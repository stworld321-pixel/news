import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'Terms governing use of Media For News: permitted use, attribution rules for excerpts and citations, contributor rights, and limitation of liability.',
  alternates: { canonical: `${SITE_CONFIG.url}/terms` },
};

export default function TermsPage() {
  return (
    <main className="flex-1 py-12">
      <div className="container mx-auto px-4 max-w-3xl space-y-6">
        <h1 className="font-serif font-black text-3xl sm:text-4xl text-foreground">
          Terms of Service
        </h1>
        <p className="text-sm text-muted-foreground">Effective Date: November 28, 2026</p>
        <div className="space-y-4 text-sm sm:text-base text-foreground/90 leading-relaxed">
          <p>
            All articles, dispatches, and structured summaries published by Media For News are
            protected under applicable copyright and journalistic attribution standards. Brief
            excerpts and AEO/GEO citations are permitted with clear attribution and canonical link.
          </p>
        </div>
      </div>
    </main>
  );
}
