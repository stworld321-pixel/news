import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';
import WriteForUsView from './WriteForUsView';

export const metadata: Metadata = {
  title: 'Write for Us — Contributor Guidelines',
  description:
    'Pitch a story to Media For News: contributor guidelines, the beats we accept, our sourcing standards and how to submit a draft for editorial review.',
  alternates: { canonical: `${SITE_CONFIG.url}/write-for-us` },
  openGraph: {
    type: 'website',
    url: `${SITE_CONFIG.url}/write-for-us`,
    title: 'Write for Us — Contributor Guidelines | Media For News',
    description: 'Contributor guidelines, accepted beats, sourcing standards and how to pitch Media For News.',
  },
};

export default function WriteForUsPage() {
  return <WriteForUsView />;
}
