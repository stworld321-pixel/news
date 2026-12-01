'use client';

import { CheckCircle2, PenSquare } from 'lucide-react';
import { useState } from 'react';

export default function WriteForUsPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <main className="flex-1 py-12">
      <div className="container mx-auto px-4 max-w-3xl space-y-8">
        <header className="space-y-3 border-b border-border pb-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-600 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
            <PenSquare className="h-3.5 w-3.5" />
            CONTRIBUTOR PITCHES
          </span>
          <h1 className="font-serif font-black text-3xl sm:text-4xl text-foreground">
            Write For Media For News
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            Pitch original English or Tamil reporting across Entertainment, Politics, Sports,
            Trending culture, and Gadgets.
          </p>
        </header>

        {submitted ? (
          <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-6 flex items-center gap-3 text-emerald-500 font-semibold">
            <CheckCircle2 className="h-5 w-5 shrink-0" />
            <span>Pitch received! Our managing editors review proposals within 48 hours.</span>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="rounded-2xl border border-border bg-card p-6 sm:p-8 space-y-4"
          >
            <input
              required
              type="text"
              placeholder="Proposed Headline *"
              className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:border-pink-500 focus:outline-none"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <select className="rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:border-pink-500 focus:outline-none">
                <option>English Edition</option>
                <option>Tamil Edition (தமிழ்)</option>
              </select>
              <select className="rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:border-pink-500 focus:outline-none">
                <option>Entertainment</option>
                <option>Politics</option>
                <option>Sports</option>
                <option>Trending</option>
                <option>Gadgets</option>
              </select>
            </div>
            <input
              required
              type="email"
              placeholder="Your Email *"
              className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:border-pink-500 focus:outline-none"
            />
            <textarea
              required
              rows={4}
              placeholder="Summarize your angle, primary sources, and key takeaways *"
              className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-pink-500 focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-xl bg-pink-600 hover:bg-pink-700 px-6 py-3 text-sm font-bold text-white transition-colors"
            >
              Submit Story Pitch
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
