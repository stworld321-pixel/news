import type { Metadata } from 'next';
import { CategoryArchiveView } from '@/components/CategoryArchiveView';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Opinion, Deep Dives & Editorial Essays',
  description:
    'Long-form investigations and buying guides across Entertainment, Politics, Sports, Trending, and Gadgets.',
  alternates: {
    canonical: `${SITE_CONFIG.url}/blog`,
    languages: {
      en: `${SITE_CONFIG.url}/blog`,
      ta: `${SITE_CONFIG.url}/tamil/blog`,
      'x-default': `${SITE_CONFIG.url}/blog`,
    },
  },
  openGraph: {
    type: 'website',
    url: `${SITE_CONFIG.url}/blog`,
    title: 'Opinion, Deep Dives & Editorial Essays | Media For News',
    description:
      'Long-form investigations and buying guides across Entertainment, Politics, Sports, Trending, and Gadgets.',
  },
};

export default function EnglishBlogIndexPage() {
  return (
    <CategoryArchiveView
      lang="en"
      badge="EDITORIAL ESSAYS"
      title="The Media For News Journal"
      subtitle="Long-form analysis, hardware lab tests, box office economics, and political deep dives from our English editorial desk."
      onlyKind="essay"
    />
  );
}
