'use client';

import { CheckCircle2, Mail } from 'lucide-react';
import { useState } from 'react';

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <main className="flex-1 py-12">
      <div className="container mx-auto px-4 max-w-3xl space-y-8">
        <header className="space-y-3 border-b border-border pb-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-600 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
            <Mail className="h-3.5 w-3.5" />
            NEWSROOM DESK
          </span>
          <h1 className="font-serif font-black text-3xl sm:text-4xl text-foreground">
            Contact Media For News
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            Send breaking news tips, press releases, corrections, or syndication inquiries to our
            English and Tamil editorial teams.
          </p>
        </header>

        {sent ? (
          <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-6 flex items-center gap-3 text-emerald-500 font-semibold">
            <CheckCircle2 className="h-5 w-5 shrink-0" />
            <span>Thank you! Your message has been routed to the Media For News desk.</span>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="rounded-2xl border border-border bg-card p-6 sm:p-8 space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase text-muted-foreground">Name *</label>
                <input
                  required
                  type="text"
                  placeholder="Your full name"
                  className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:border-pink-500 focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase text-muted-foreground">Email *</label>
                <input
                  required
                  type="email"
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:border-pink-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase text-muted-foreground">
                Desk / Edition
              </label>
              <select className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:border-pink-500 focus:outline-none">
                <option>English Newsroom (General / Tips)</option>
                <option>Tamil Newsroom (தமிழ் பதிப்பு)</option>
                <option>Entertainment & Cinema Desk</option>
                <option>Politics & Policy Desk</option>
                <option>Sports & Gadgets Desk</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase text-muted-foreground">Message *</label>
              <textarea
                required
                rows={5}
                placeholder="Share details, links, or press inquiries..."
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-pink-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="rounded-xl bg-pink-600 hover:bg-pink-700 px-6 py-3 text-sm font-bold text-white transition-colors"
            >
              Send to Editorial Desk
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
