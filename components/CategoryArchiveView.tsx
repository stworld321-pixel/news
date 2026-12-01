'use client';

import { useMemo, useState } from 'react';
import { CATEGORIES } from '@/lib/site-config';
import { CategorySlug, EditionLang } from '@/lib/types';
import { ArticleCard } from './ArticleCard';
import { useNewsroom } from './NewsroomProvider';

interface CategoryArchiveViewProps {
  lang: EditionLang;
  title: string;
  subtitle: string;
  badge: string;
  fixedCategory?: CategorySlug;
  onlyKind?: 'news' | 'essay';
}

export function CategoryArchiveView({
  lang,
  title,
  subtitle,
  badge,
  fixedCategory,
  onlyKind,
}: CategoryArchiveViewProps) {
  const isTamil = lang === 'ta';
  const { getEditionArticles } = useNewsroom();
  const pool = getEditionArticles(lang);

  const [selectedCategory, setSelectedCategory] = useState<'all' | CategorySlug>(
    fixedCategory ?? 'all'
  );
  const [sortOrder, setSortOrder] = useState<'latest' | 'long'>('latest');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const baseItems = useMemo(() => {
    let list = [...pool];
    if (fixedCategory) {
      list = list.filter((a) => a.category === fixedCategory);
    } else if (selectedCategory !== 'all') {
      list = list.filter((a) => a.category === selectedCategory);
    }
    if (onlyKind) {
      list = list.filter((a) => a.kind === onlyKind);
    }
    if (selectedTag) {
      list = list.filter((a) => a.tags.includes(selectedTag));
    }
    if (sortOrder === 'long') {
      list.sort((a, b) => b.readTimeMinutes - a.readTimeMinutes);
    } else {
      list.sort(
        (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
      );
    }
    return list;
  }, [pool, fixedCategory, selectedCategory, onlyKind, selectedTag, sortOrder]);

  const allTags = useMemo(() => {
    const tagSet = new Set<string>();
    pool.forEach((a) => {
      if (fixedCategory && a.category !== fixedCategory) return;
      if (onlyKind && a.kind !== onlyKind) return;
      a.tags.forEach((t) => tagSet.add(t));
    });
    return Array.from(tagSet);
  }, [pool, fixedCategory, onlyKind]);

  return (
    <main lang={isTamil ? 'ta' : 'en'} className={`flex-1 py-10 sm:py-14 ${isTamil ? 'font-tamil' : ''}`}>
      <div className="container mx-auto px-4 max-w-7xl space-y-8">
        <div className="border-b-2 border-slate-900 dark:border-slate-100 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-flex rounded-full bg-pink-600 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
              {badge}
            </span>
            <h1 className="font-serif font-black text-3xl sm:text-4xl lg:text-5xl text-foreground tracking-tight">
              {title}
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground max-w-3xl">{subtitle}</p>
          </div>

          <div className="inline-flex items-center rounded-xl border border-border bg-card p-1 gap-1 self-start sm:self-auto shrink-0">
            <button
              type="button"
              onClick={() => setSortOrder('latest')}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                sortOrder === 'latest'
                  ? 'bg-pink-600 text-white'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {isTamil ? 'புதியவை' : 'Latest'}
            </button>
            <button
              type="button"
              onClick={() => setSortOrder('long')}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                sortOrder === 'long'
                  ? 'bg-pink-600 text-white'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {isTamil ? 'விரிவான வாசிப்பு' : 'Long Reads'}
            </button>
          </div>
        </div>

        {!fixedCategory && (
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-bold border transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-pink-600 border-pink-600 text-white'
                  : 'bg-card border-border text-muted-foreground hover:text-foreground'
              }`}
            >
              {isTamil ? 'அனைத்தும்' : 'All Desks'}
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-bold border transition-colors ${
                  selectedCategory === cat.slug
                    ? 'bg-pink-600 border-pink-600 text-white'
                    : 'bg-card border-border text-muted-foreground hover:text-foreground'
                }`}
              >
                {isTamil ? cat.nameTa : cat.nameEn}
              </button>
            ))}
          </div>
        )}

        {allTags.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedTag(null)}
              className={`rounded-full px-3 py-1 text-xs font-semibold border transition-colors ${
                selectedTag === null
                  ? 'border-pink-600 bg-pink-600/15 text-pink-600 dark:text-pink-400'
                  : 'border-border bg-card text-muted-foreground hover:text-foreground'
              }`}
            >
              {isTamil ? '#அனைத்து தலைப்புகள்' : '#All Topics'}
            </button>
            {allTags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                className={`rounded-full px-3 py-1 text-xs font-semibold border transition-colors ${
                  selectedTag === tag
                    ? 'border-pink-600 bg-pink-600/15 text-pink-600 dark:text-pink-400'
                    : 'border-border bg-card text-muted-foreground hover:text-foreground'
                }`}
              >
                #{tag}
              </button>
            ))}
          </div>
        )}

        {baseItems.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border p-12 text-center text-sm text-muted-foreground">
            {isTamil
              ? 'இந்தத் தேர்விற்குப் பொருந்தும் தமிழ் செய்திகள் இல்லை.'
              : 'No English stories match the selected filters.'}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {baseItems.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
