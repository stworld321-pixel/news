'use client';

import { ArrowRight, Bookmark, Flame, Globe, Search, Sparkles, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { getArticleUrl, searchArticlesByLang } from '@/lib/articles';
import { EditionLang } from '@/lib/types';
import { useNewsroom } from './NewsroomProvider';

export function SearchModal() {
  const { isSearchOpen, setIsSearchOpen, getEditionArticles } = useNewsroom();
  const pathname = usePathname();
  const defaultLang: EditionLang = pathname?.startsWith('/tamil') ? 'ta' : 'en';
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isSearchOpen]);

  // Strictly searches ONLY the active language edition so English & Tamil never mix
  const editionPool = getEditionArticles(defaultLang);
  const results = useMemo(
    () => searchArticlesByLang(query, defaultLang, editionPool),
    [query, defaultLang, editionPool]
  );

  if (!isSearchOpen) return null;

  const isTamil = defaultLang === 'ta';

  return (
    <div
      className="fixed inset-0 z-[80] flex items-start justify-center bg-slate-950/75 backdrop-blur-sm px-4 pt-16 sm:pt-24"
      onClick={() => setIsSearchOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label={isTamil ? 'தமிழ் செய்திகளைத் தேடுங்கள்' : 'Search English News'}
    >
      <div
        className="w-full max-w-2xl rounded-2xl border border-border bg-white dark:bg-slate-900 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
          <Search className="h-5 w-5 text-pink-600 dark:text-pink-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isTamil
                ? 'தமிழ் செய்திகள், சினிமா, அரசியல், விளையாட்டு, கேட்ஜெட்ஸ் தேடுங்கள்...'
                : 'Search entertainment, politics, sports, trending, or gadgets...'
            }
            className="w-full bg-transparent text-sm sm:text-base text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <span className="hidden sm:inline-flex items-center rounded-md border border-border bg-muted px-2 py-0.5 font-mono text-[10px] font-semibold text-muted-foreground">
            {isTamil ? 'தமிழ்' : 'EN'}
          </span>
          <button
            type="button"
            onClick={() => setIsSearchOpen(false)}
            className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-4 space-y-5">
          {!query.trim() && (
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-2.5">
                {isTamil ? 'விரைவு இணைப்புகள் (தமிழ் பதிப்பு)' : 'Quick Navigation (English Edition)'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {(isTamil
                  ? [
                      { label: 'டிரெண்டிங் ரேடார்', href: '/tamil/trending', icon: Flame },
                      { label: 'சினிமா & பொழுதுபோக்கு', href: '/tamil/category/entertainment', icon: Sparkles },
                      { label: 'சேமித்த தமிழ் செய்திகள்', href: '/tamil/saved', icon: Bookmark },
                      { label: 'English Edition', href: '/', icon: Globe },
                    ]
                  : [
                      { label: 'Trending Radar Console', href: '/trending', icon: Flame },
                      { label: 'Entertainment & Cinema', href: '/category/entertainment', icon: Sparkles },
                      { label: 'Saved Reading List', href: '/saved', icon: Bookmark },
                      { label: 'தமிழ் பதிப்பு (Tamil Edition)', href: '/tamil', icon: Globe },
                    ]
                ).map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsSearchOpen(false)}
                      className="flex items-center justify-between rounded-xl border border-border bg-slate-50 dark:bg-slate-800/50 px-3 py-2.5 text-xs font-semibold hover:border-pink-500/50 hover:text-pink-600 dark:hover:text-pink-400 transition-colors"
                    >
                      <span className="flex items-center gap-2">
                        <Icon className="h-3.5 w-3.5 text-pink-600 dark:text-pink-400" />
                        {item.label}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-2.5">
              {query.trim()
                ? isTamil
                  ? `தமிழ் முடிவுகள் (${results.length})`
                  : `Matching Dispatches (${results.length})`
                : isTamil
                  ? 'சமீபத்திய தமிழ் செய்திகள்'
                  : 'Latest English Dispatches'}
            </p>
            {results.length === 0 ? (
              <div className="rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
                {isTamil
                  ? 'பொருந்தும் தமிழ் செய்திகள் எதுவும் கிடைக்கவில்லை.'
                  : 'No matching English articles found. Try another keyword.'}
              </div>
            ) : (
              <div className="space-y-2">
                {results.map((article) => (
                  <Link
                    key={article.id}
                    href={getArticleUrl(article)}
                    onClick={() => setIsSearchOpen(false)}
                    className="group flex items-start justify-between gap-3 rounded-xl border border-transparent p-2.5 hover:border-pink-500/30 hover:bg-pink-500/5 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="inline-flex rounded bg-pink-600/10 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-pink-600 dark:text-pink-400">
                          {article.categoryLabel}
                        </span>
                        <span className="text-[11px] text-muted-foreground">
                          {article.displayDate} · {article.readTimeMinutes} {isTamil ? 'நிமிடம்' : 'min read'}
                        </span>
                      </div>
                      <h4 className="font-serif text-sm font-bold text-foreground group-hover:text-pink-600 dark:group-hover:text-pink-400 line-clamp-1">
                        {article.title}
                      </h4>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-pink-600 shrink-0 mt-1" />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
