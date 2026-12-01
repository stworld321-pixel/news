import type { Metadata } from 'next';
import { CategoryArchiveView } from '@/components/CategoryArchiveView';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'தமிழ் சிறப்புக் கட்டுரைகள் & அலசல்கள்',
  description: 'சினிமா, அரசியல், விளையாட்டு மற்றும் தொழில்நுட்பத் துறைகளின் ஆழமான தமிழ் கட்டுரைகள்.',
  alternates: {
    canonical: `${SITE_CONFIG.url}/tamil/blog`,
    languages: {
      ta: `${SITE_CONFIG.url}/tamil/blog`,
      en: `${SITE_CONFIG.url}/blog`,
      'x-default': `${SITE_CONFIG.url}/blog`,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'ta_IN',
    url: `${SITE_CONFIG.url}/tamil/blog`,
    title: 'தமிழ் சிறப்புக் கட்டுரைகள் & அலசல்கள் | Media For News',
    description: 'சினிமா, அரசியல், விளையாட்டு மற்றும் தொழில்நுட்பத் துறைகளின் ஆழமான தமிழ் கட்டுரைகள்.',
  },
};

export default function TamilBlogPage() {
  return (
    <CategoryArchiveView
      lang="ta"
      badge="தமிழ் கட்டுரைப் பிரிவு"
      title="சிறப்புக் கட்டுரைகள் & ஆழமான அலசல்கள்"
      subtitle="சினிமா, அரசியல், விளையாட்டு மற்றும் கேட்ஜெட்ஸ் துறைகளில் விரிவான தமிழ் கட்டுரைகள்."
      onlyKind="essay"
    />
  );
}
