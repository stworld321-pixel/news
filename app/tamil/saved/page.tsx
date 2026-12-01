import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';
import { SavedArticlesView } from '@/components/SavedArticlesView';

export const metadata: Metadata = {
  title: 'சேமித்த தமிழ் கட்டுரைகள்',
  description:
    'Media For News தமிழ் பதிப்பில் நீங்கள் சேமித்த சினிமா, அரசியல், விளையாட்டு, டிரெண்டிங் மற்றும் கேட்ஜெட்ஸ் செய்திகள் அனைத்தும் ஒரே இடத்தில்.',
  alternates: { canonical: `${SITE_CONFIG.url}/tamil/saved` },
  robots: { index: false, follow: true },
};

export default function TamilSavedPage() {
  return <SavedArticlesView lang="ta" />;
}
