import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';
import { SavedArticlesView } from '@/components/SavedArticlesView';

export const metadata: Metadata = {
  title: 'Your Saved Articles',
  description:
    'Every Media For News story you have bookmarked, kept on this device across the Entertainment, Politics, Sports, Trending and Gadgets desks.',
  alternates: { canonical: `${SITE_CONFIG.url}/saved` },
  robots: { index: false, follow: true },
};

export default function EnglishSavedPage() {
  return <SavedArticlesView lang="en" />;
}
