import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How Media For News handles reader data: cookies, analytics, saved-article storage on your device, third-party embeds, and how to contact us about it.',
  alternates: { canonical: `${SITE_CONFIG.url}/privacy` },
};

export default function PrivacyPage() {
  return (
    <main className="flex-1 py-12">
      <div className="container mx-auto px-4 max-w-3xl space-y-6">
        <h1 className="font-serif font-black text-3xl sm:text-4xl text-foreground">
          Privacy Policy
        </h1>
        <p className="text-sm text-muted-foreground">Effective Date: November 28, 2026</p>
        <div className="space-y-4 text-sm sm:text-base text-foreground/90 leading-relaxed">
          <p>
            Media For News respects reader privacy. Bookmarks and theme preferences are stored
            locally in your browser via `localStorage` and are never sold to third-party data
            brokers.
          </p>
          <p>
            If you subscribe to our morning news dispatch, your email address is used strictly to
            deliver your chosen English or Tamil briefing and can be removed at any time.
          </p>
        </div>
      </div>
    </main>
  );
}
