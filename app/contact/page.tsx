import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';
import ContactView from './ContactView';

// The view is a client component and cannot export metadata, so without this
// wrapper the page inherited the root layout's title, description and canonical
// — which pointed at the homepage.
export const metadata: Metadata = {
  title: 'Contact the Newsroom',
  description:
    'Reach the Media For News editorial desk with a news tip, a correction request, a partnership enquiry or a press release for any of our seven desks.',
  alternates: { canonical: `${SITE_CONFIG.url}/contact` },
  openGraph: {
    type: 'website',
    url: `${SITE_CONFIG.url}/contact`,
    title: 'Contact the Newsroom | Media For News',
    description: 'News tips, corrections, partnerships and press enquiries for the Media For News editorial desk.',
  },
};

export default function ContactPage() {
  return <ContactView />;
}
