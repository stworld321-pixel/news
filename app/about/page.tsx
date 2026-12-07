import type { Metadata } from 'next';
import { ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { AUTHORS } from '@/lib/authors';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'About Media For News & Editorial Policy',
  description:
    'How Media For News compiles, drafts and corrects its English and Tamil news stories, including our use of AI.',
  alternates: { canonical: `${SITE_CONFIG.url}/about` },
};

export default function AboutPage() {
  return (
    <main className="flex-1 py-12">
      <div className="container mx-auto px-4 max-w-4xl space-y-10">
        <header className="space-y-4 border-b border-border pb-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-600 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
            <ShieldCheck className="h-3.5 w-3.5" />
            EDITORIAL MASTHEAD
          </span>
          <h1 className="font-serif font-black text-3xl sm:text-5xl text-foreground tracking-tight">
            About Media For News
          </h1>
          <p className="text-base text-muted-foreground leading-relaxed">
            Media For News is an independent, multi-desk digital publication reporting on
            Entertainment, Politics, Sports, Trending culture, Gadgets, Business, and World
            developments—with completely separated English and Tamil editions.
          </p>
        </header>

        <section id="ethics" className="space-y-3">
          <h2 className="font-serif font-bold text-2xl text-foreground">
            How Our Stories Are Made
          </h2>
          <p className="text-sm sm:text-base text-foreground/90 leading-relaxed">
            Our stories are compiled from reporting by other publications and drafted with AI
            assistance. Automated checks reject drafts that are too short, copy source wording or use
            figures the sources do not contain. These checks are not a human fact-check. Where a story
            lists its sources, please read them for the original reporting.
          </p>
        </section>

        <section id="corrections" className="space-y-3">
          <h2 className="font-serif font-bold text-2xl text-foreground">
            Corrections & Bilingual Publishing
          </h2>
          <p className="text-sm sm:text-base text-foreground/90 leading-relaxed">
            We publish separate English and Tamil editions. When we correct a story, we update its
            timestamp.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-serif font-bold text-2xl text-foreground">Who Publishes This</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {Object.values(AUTHORS).map((author) => (
              <div
                key={author.id}
                className="rounded-2xl border border-border bg-card p-5 flex items-start gap-4"
              >
                <img
                  src={author.avatar}
                  alt={author.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-pink-500/40 shrink-0"
                />
                <div className="space-y-1">
                  <h3 className="font-serif font-bold text-base text-foreground">{author.name}</h3>
                  <p className="text-xs font-semibold text-pink-600 dark:text-pink-400">
                    {author.role}
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed">{author.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="pt-4">
          <Link
            href="/contact"
            className="inline-flex rounded-xl bg-pink-600 hover:bg-pink-700 px-5 py-2.5 text-sm font-bold text-white transition-colors"
          >
            Contact the Editorial Desk →
          </Link>
        </div>
      </div>
    </main>
  );
}
