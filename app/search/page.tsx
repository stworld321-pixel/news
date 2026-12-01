import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';
import SearchView from './SearchView';

// Search result pages are thin and infinitely variable by query, so they
// self-canonicalise and stay out of the index while still passing link equity.
export const metadata: Metadata = {
  title: 'Search Media For News',
  description:
    'Search every Media For News story across our Entertainment, Politics, Sports, Trending, Gadgets, Business and World desks, in English and Tamil.',
  alternates: { canonical: `${SITE_CONFIG.url}/search` },
  robots: { index: false, follow: true },
};

export default function SearchPage() {
  return <SearchView />;
}
