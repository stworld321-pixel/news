'use client';

import { Activity, ArrowRight, ChevronDown, ChevronUp, Flame } from 'lucide-react';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { getRadarEventsByLang } from '@/lib/articles';
import { CATEGORIES } from '@/lib/site-config';
import { CategorySlug, EditionLang } from '@/lib/types';

export function TrendingRadarView({ lang }: { lang: EditionLang }) {
  const isTamil = lang === 'ta';
  const events = getRadarEventsByLang(lang);
  const [selectedCat, setSelectedCat] = useState<'all' | CategorySlug>('all');
  const [expandedId, setExpandedId] = useState<string | null>(events[0]?.id ?? null);

  const filtered = useMemo(() => {
    if (selectedCat === 'all') return events;
    return events.filter((e) => e.category === selectedCat);
  }, [events, selectedCat]);

  return (
    <main className={`flex-1 py-10 sm:py-14 ${isTamil ? 'font-tamil' : ''}`}>
      <div className="container mx-auto px-4 max-w-5xl space-y-8">
        <div className="space-y-3 border-b border-border pb-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-pink-600/15 border border-pink-500/30 px-3 py-1 text-xs font-bold uppercase tracking-wider text-pink-600 dark:text-pink-400">
            <Activity className="h-3.5 w-3.5 animate-pulse" />
            <span>
              {isTamil ? 'டிரெண்டிங் செய்திகள்' : 'TRENDING NOW'}
            </span>
          </div>
          <h1 className="font-serif font-black text-3xl sm:text-4xl lg:text-5xl text-foreground tracking-tight">
            {isTamil
              ? 'டிரெண்டிங் நிகழ்வுகள் & சிறப்புச் செய்திகள்'
              : 'Trending Stories & Developing Coverage'}
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-3xl">
            {isTamil
              ? 'தமிழ் சினிமா, அரசியல், விளையாட்டு மற்றும் தொழில்நுட்ப உலகில் தற்போது அதிகம் பேசப்படும் செய்திகளின் நேரலைத் தொகுப்பு.'
              : 'Top developing stories across Entertainment, Politics, Sports, Trending culture, and Gadgets.'}
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          <button
            type="button"
            onClick={() => setSelectedCat('all')}
            className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-bold border transition-colors ${
              selectedCat === 'all'
                ? 'bg-pink-600 border-pink-600 text-white'
                : 'bg-card border-border text-muted-foreground hover:text-foreground'
            }`}
          >
            {isTamil ? 'அனைத்தும்' : 'All Signals'}
          </button>
          {CATEGORIES.filter((c) => ['trending', 'entertainment', 'politics', 'sports', 'gadgets'].includes(c.slug)).map(
            (cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setSelectedCat(cat.slug)}
                className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-bold border transition-colors ${
                  selectedCat === cat.slug
                    ? 'bg-pink-600 border-pink-600 text-white'
                    : 'bg-card border-border text-muted-foreground hover:text-foreground'
                }`}
              >
                {isTamil ? cat.nameTa : cat.nameEn}
              </button>
            )
          )}
        </div>

        {/* Radar Timeline Cards */}
        <div className="space-y-4">
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
              {isTamil
                ? 'இந்தப் பிரிவில் தற்போது ரேடார் நிகழ்வுகள் இல்லை.'
                : 'No active radar events in this category right now.'}
            </div>
          ) : (
            filtered.map((ev) => {
              const isOpen = expandedId === ev.id;
              return (
                <div
                  key={ev.id}
                  className="rounded-2xl border border-border bg-card p-6 space-y-4 hover:border-pink-500/50 transition-colors"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-pink-600 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                        {ev.badge}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                        <Flame className="h-3 w-3" />
                        {ev.status}
                      </span>
                    </div>
                    <span className="text-xs font-medium text-muted-foreground">
                      {ev.date} · {ev.region}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h2 className="font-serif font-bold text-xl sm:text-2xl text-foreground">
                      {ev.title}
                    </h2>
                    <p className="text-sm text-muted-foreground leading-relaxed">{ev.summary}</p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-pink-600 to-fuchsia-400"
                        style={{ width: `${Math.min(100, ev.impactScore * 10)}%` }}
                      />
                    </div>
                    <span className="font-mono text-xs font-bold text-pink-600 dark:text-pink-400">
                      {ev.impactScore}/10
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : ev.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-foreground hover:text-pink-600 dark:hover:text-pink-400"
                    >
                      <span>
                        {isOpen
                          ? isTamil
                            ? 'பகுப்பாய்வை மறை'
                            : 'Hide Forensic Analysis'
                          : isTamil
                            ? 'முழுப் பகுப்பாய்வைக் காண்க'
                            : 'Expand Newsroom Analysis'}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </button>

                    <Link
                      href={ev.href}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-pink-600 dark:text-pink-400 hover:underline"
                    >
                      <span>{isTamil ? 'முழுச் செய்தியைப் படிக்க' : 'Read Full Story'}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>

                  {isOpen && (
                    <div className="rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-border p-4 space-y-3">
                      <p className="text-sm text-foreground/90 leading-relaxed">{ev.analysis}</p>
                      <div className="flex flex-wrap gap-2">
                        {ev.keySignals.map((sig) => (
                          <span
                            key={sig}
                            className="rounded-md bg-pink-500/10 border border-pink-500/20 px-2.5 py-1 text-xs font-semibold text-pink-600 dark:text-pink-400"
                          >
                            {sig}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </main>
  );
}
