import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How Media For News handles reader data: saved articles on your device, hosting data and content loaded from other websites.',
  alternates: { canonical: `${SITE_CONFIG.url}/privacy` },
};

export default function PrivacyPage() {
  return (
    <main className="flex-1 py-12">
      <div className="container mx-auto px-4 max-w-3xl space-y-6">
        <h1 className="font-serif font-black text-3xl sm:text-4xl text-foreground">
          Privacy Policy
        </h1>
        <p className="text-sm text-muted-foreground">Effective Date: December 7, 2026</p>
        <div className="space-y-4 text-sm sm:text-base text-foreground/90 leading-relaxed">
          <p>
            Media For News respects reader privacy. Bookmarks and theme preferences are stored
            locally in your browser via `localStorage` and are never sold to third-party data
            brokers.
          </p>
          <p>
            This site has no sign-up, comment or contact forms for readers. Our hosting provider
            processes technical data such as your IP address to deliver pages, and images and fonts
            loaded from other websites are subject to those providers&apos; own policies.
          </p>
        </div>
      </div>
    </main>
  );
}
