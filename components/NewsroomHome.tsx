'use client';

import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Mail,
  Radio,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import {
  getArticleUrl,
  getEssaysByLang,
  getLiveWireByLang,
} from '@/lib/articles';
import { getAuthor } from '@/lib/authors';
import { CATEGORIES } from '@/lib/site-config';
import { CategorySlug, EditionLang } from '@/lib/types';
import { ArticleCard } from './ArticleCard';
import { useNewsroom } from './NewsroomProvider';

export function NewsroomHome({ lang }: { lang: EditionLang }) {
  const isTamil = lang === 'ta';
  const { getEditionArticles } = useNewsroom();
  const allArticles = getEditionArticles(lang);
  const liveWire = getLiveWireByLang(lang);
  const essays = getEssaysByLang(lang, allArticles);

  // Hero picks (100% isolated to active language)
  const leadHero = allArticles.find((a) => a.isLeadHero) ?? allArticles[0];
  const leadAuthor = getAuthor(leadHero.authorId);
  const developingStories = allArticles
    .filter((a) => a.id !== leadHero.id)
    .slice(0, 3);
  const trendingIntelligence = allArticles
    .filter((a) => a.id !== leadHero.id && !developingStories.some((d) => d.id === a.id))
    .slice(0, 3);

  // Live Feed interactive state
  const [kindFilter, setKindFilter] = useState<'all' | 'news' | 'essay'>('all');
  const [sortBy, setSortBy] = useState<'latest' | 'long'>('latest');
  const [categoryFilter, setCategoryFilter] = useState<'all' | CategorySlug>('all');
  const [visibleCount, setVisibleCount] = useState(6);

  // Morning Briefing CTA state
  const [memoEmail, setMemoEmail] = useState('');
  const [memoSubscribed, setMemoSubscribed] = useState(false);

  const newsCount = allArticles.filter((a) => a.kind === 'news').length;
  const essayCount = allArticles.filter((a) => a.kind === 'essay').length;

  const filteredFeed = useMemo(() => {
    let list = [...allArticles];
    if (kindFilter !== 'all') {
      list = list.filter((a) => a.kind === kindFilter);
    }
    if (categoryFilter !== 'all') {
      list = list.filter((a) => a.category === categoryFilter);
    }
    if (sortBy === 'long') {
      list.sort((a, b) => b.readTimeMinutes - a.readTimeMinutes);
    } else {
      list.sort(
        (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
      );
    }
    return list;
  }, [allArticles, kindFilter, categoryFilter, sortBy]);

  const visibleFeed = filteredFeed.slice(0, visibleCount);
  const remainingCount = Math.max(0, filteredFeed.length - visibleFeed.length);

  return (
    <main className={`flex-1 ${isTamil ? 'font-tamil' : ''}`}>
      {/* SECTION 0: FRONT PAGE DISPATCH HERO */}
      <section className="py-6 sm:py-8 border-b border-border bg-white dark:bg-[#070A10] transition-colors">
        <div className="container mx-auto px-4">
          {/* Dispatch Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 mb-6 border-b-2 border-slate-900 dark:border-slate-100">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-pink-600 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                {isTamil ? 'முதன்மைச் செய்திகள்' : 'TOP STORIES'}
              </span>
              <span className="text-xs text-muted-foreground">
                {isTamil
                  ? 'சினிமா • அரசியல் • விளையாட்டு • டிரெண்டிங் • கேட்ஜெட்ஸ்'
                  : 'Entertainment • Politics • Sports • Trending • Gadgets'}
              </span>
            </div>

            <div className="flex items-center gap-3 text-xs font-medium shrink-0">
              <span className="inline-flex items-center gap-1.5 text-foreground">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                {isTamil ? 'நேரலை செய்திகள்' : 'Live Coverage'}
              </span>
            </div>
          </div>

          {/* 3-Column Front Page Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT COLUMN: Developing Stories (3 cols) */}
            <div className="lg:col-span-3 lg:border-r lg:border-border lg:pr-6 space-y-5 order-2 lg:order-1">
              <div className="flex items-center justify-between pb-2 border-b border-border">
                <h2 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-pink-600 dark:text-pink-400">
                  <TrendingUp className="h-3.5 w-3.5" />
                  <span>{isTamil ? 'முக்கிய செய்திகள்' : 'DEVELOPING STORIES'}</span>
                </h2>
                <span className="text-[11px] text-muted-foreground">
                  {isTamil ? 'சிறப்புத் தேர்வு' : 'Top Picks'}
                </span>
              </div>

              {developingStories[0] && (
                <article className="group space-y-3 pb-4 border-b border-border">
                  <Link
                    href={getArticleUrl(developingStories[0])}
                    className="relative block aspect-[16/10] w-full overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800"
                  >
                    <img
                      src={developingStories[0].coverImage}
                      alt={developingStories[0].coverAlt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-2.5 left-2.5 rounded-full bg-pink-600 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                      {developingStories[0].categoryLabel}
                    </span>
                  </Link>

                  <div className="text-[11px] text-muted-foreground">
                    {developingStories[0].displayDate} • {developingStories[0].displayTime} •{' '}
                    {developingStories[0].readTimeMinutes} {isTamil ? 'நிமிடம்' : 'min read'}
                  </div>

                  <Link href={getArticleUrl(developingStories[0])} className="block">
                    <h3 className="font-serif font-bold text-base leading-snug text-foreground group-hover:text-pink-600 dark:group-hover:text-pink-400 transition-colors line-clamp-3">
                      {developingStories[0].title}
                    </h3>
                  </Link>

                  <p className="text-xs text-muted-foreground line-clamp-2">
                    {developingStories[0].excerpt}
                  </p>
                </article>
              )}

              <div className="space-y-4">
                {developingStories.slice(1).map((item) => (
                  <article
                    key={item.id}
                    className="group flex items-start justify-between gap-3 pb-4 border-b border-border last:border-b-0 last:pb-0"
                  >
                    <div className="min-w-0 space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-pink-600 dark:text-pink-400">
                        {item.categoryLabel}
                      </span>
                      <Link href={getArticleUrl(item)} className="block">
                        <h3 className="font-serif font-bold text-sm leading-snug text-foreground group-hover:text-pink-600 dark:group-hover:text-pink-400 transition-colors line-clamp-3">
                          {item.title}
                        </h3>
                      </Link>
                      <div className="text-[11px] text-muted-foreground">
                        {item.displayDate} • {item.displayTime}
                      </div>
                    </div>

                    <Link
                      href={getArticleUrl(item)}
                      className="w-[78px] h-[78px] rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0 border border-border"
                    >
                      <img
                        src={item.coverImage}
                        alt={item.coverAlt}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </Link>
                  </article>
                ))}
              </div>
            </div>

            {/* CENTER COLUMN: Lead Story (6 cols) */}
            <div className="lg:col-span-6 space-y-4 order-1 lg:order-2">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-slate-900 border border-border group">
                <Link href={getArticleUrl(leadHero)} className="block w-full h-full">
                  <img
                    src={leadHero.coverImage}
                    alt={leadHero.coverAlt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                </Link>

                <Link
                  href={
                    isTamil
                      ? `/tamil/category/${leadHero.category}`
                      : `/category/${leadHero.category}`
                  }
                  className="absolute top-4 left-4 rounded-full bg-pink-600 hover:bg-pink-700 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-md transition-colors"
                >
                  {leadHero.categoryLabel}
                </Link>

                <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-black/75 border border-amber-400/40 px-3 py-1 text-[11px] font-semibold text-amber-300 backdrop-blur-sm">
                  <Sparkles className="h-3 w-3" />
                  {isTamil ? 'முதன்மைச் செய்தி' : 'Lead Story'}
                </span>

                <div className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-black/70 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                  <Calendar className="h-3 w-3 text-pink-400" />
                  <span>
                    {leadHero.displayDate} • {leadHero.displayTime}
                  </span>
                </div>

                <div className="absolute bottom-4 right-4 rounded-full bg-pink-600 px-3 py-1 text-[11px] font-bold text-white shadow-md">
                  {leadHero.readTimeMinutes} {isTamil ? 'நிமிட வாசிப்பு' : 'min read'}
                </div>
              </div>

              <div className="space-y-3 pt-1">
                <Link href={getArticleUrl(leadHero)} className="block group">
                  <h1 className="font-serif font-black text-2xl sm:text-3xl lg:text-[38px] leading-[1.12] tracking-tight text-foreground group-hover:text-pink-600 dark:group-hover:text-pink-400 transition-colors">
                    {leadHero.title}
                  </h1>
                </Link>

                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {leadHero.excerpt}
                </p>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={leadAuthor.avatar}
                      alt={isTamil ? leadAuthor.nameTa : leadAuthor.name}
                      className="w-10 h-10 rounded-full object-cover border-2 border-pink-500/40"
                    />
                    <div>
                      <div className="text-sm font-bold text-foreground">
                        {isTamil ? leadAuthor.nameTa : leadAuthor.name}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {isTamil ? leadAuthor.roleTa : leadAuthor.role}
                      </div>
                    </div>
                  </div>

                  <Link
                    href={getArticleUrl(leadHero)}
                    className="inline-flex items-center gap-2 rounded-xl bg-pink-600 hover:bg-pink-700 px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm transition-colors"
                  >
                    <span>{isTamil ? 'முழு செய்தியைப் படிக்க' : 'Read Full Story'}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Live News Wire + Most Read (3 cols) */}
            <div className="lg:col-span-3 lg:border-l lg:border-border lg:pl-6 space-y-6 order-3">
              {/* Live News Wire */}
              <div className="space-y-3.5">
                <div className="flex items-center justify-between pb-2 border-b border-border">
                  <h2 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-pink-600 dark:text-pink-400">
                    <Radio className="h-3.5 w-3.5" />
                    <span>{isTamil ? 'உடனுக்குடன் செய்திகள்' : 'LATEST UPDATES'}</span>
                  </h2>
                  <span className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-500">
                    {isTamil ? 'நேரலை' : 'Live'}
                  </span>
                </div>

                <div className="space-y-3">
                  {liveWire.map((wire, idx) => (
                    <Link
                      key={wire.id}
                      href={wire.href}
                      className="block group space-y-1 pb-3 border-b border-border/70 last:border-b-0 last:pb-0"
                    >
                      <div className="flex items-center justify-between text-[11px] font-semibold">
                        <span className="text-pink-600 dark:text-pink-400">
                          {wire.time} • {wire.tag}
                        </span>
                        <span
                          className={`w-2 h-2 rounded-full ${
                            idx === 0 ? 'bg-pink-500 animate-pulse' : 'bg-emerald-500'
                          }`}
                        />
                      </div>
                      <p className="text-xs text-foreground/90 group-hover:text-pink-600 dark:group-hover:text-pink-400 leading-relaxed transition-colors">
                        {wire.text}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Trending Now */}
              <div className="space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-border">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    {isTamil ? 'அதிகம் படிக்கப்பட்டவை' : 'MOST READ'}
                  </h2>
                  <Link
                    href={isTamil ? '/tamil/category/trending' : '/category/trending'}
                    className="text-[11px] font-semibold text-pink-600 dark:text-pink-400 hover:underline"
                  >
                    {isTamil ? 'அனைத்தும்' : 'View all'}
                  </Link>
                </div>

                <div className="space-y-3">
                  {trendingIntelligence.map((item) => (
                    <Link
                      key={item.id}
                      href={getArticleUrl(item)}
                      className="group flex items-start gap-3 pb-3 border-b border-border/70 last:border-b-0 last:pb-0"
                    >
                      <div className="w-[62px] h-[62px] rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0 border border-border">
                        <img
                          src={item.coverImage}
                          alt={item.coverAlt}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="min-w-0 space-y-1">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-pink-600 dark:text-pink-400">
                          {item.categoryLabel}
                        </span>
                        <h3 className="font-serif font-bold text-xs sm:text-sm leading-snug text-foreground group-hover:text-pink-600 dark:group-hover:text-pink-400 line-clamp-2 transition-colors">
                          {item.title}
                        </h3>
                        <span className="block text-[11px] text-muted-foreground">
                          {item.readTimeMinutes} {isTamil ? 'நிமிடம்' : 'min read'}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: DAILY LIVE FEED (STRICTLY SEPARATED BY LANG) */}
      <section className="py-12 border-b border-border">
        <div className="container mx-auto px-4 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-pink-600 dark:text-pink-400">
                <span className="w-2 h-2 rounded-full bg-pink-500 animate-pulse" />
                {isTamil ? 'இன்றைய செய்திகள்' : 'LATEST STORIES'}
              </span>
              <h2 className="font-serif font-black text-2xl sm:text-3xl lg:text-4xl text-foreground tracking-tight">
                {isTamil
                  ? 'அண்மைத் தமிழ் செய்திகள் & கட்டுரைகள்'
                  : 'Latest News & Editorial Coverage'}
              </h2>
            </div>
          </div>

          {/* Filter Row 1: Type Tabs + Sort Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center rounded-xl border border-border bg-card p-1 gap-1">
              {[
                {
                  key: 'all' as const,
                  label: isTamil
                    ? `அனைத்தும் (${allArticles.length})`
                    : `All (${allArticles.length})`,
                },
                {
                  key: 'news' as const,
                  label: isTamil ? `செய்திகள் (${newsCount})` : `News (${newsCount})`,
                },
                {
                  key: 'essay' as const,
                  label: isTamil ? `கட்டுரைகள் (${essayCount})` : `Features (${essayCount})`,
                },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => {
                    setKindFilter(tab.key);
                    setVisibleCount(6);
                  }}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors ${
                    kindFilter === tab.key
                      ? 'bg-pink-600 text-white'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="inline-flex items-center rounded-xl border border-border bg-card p-1 gap-1">
              {[
                { key: 'latest' as const, label: isTamil ? 'புதியவை' : 'Latest' },
                { key: 'long' as const, label: isTamil ? 'விரிவானவை' : 'Long Reads' },
              ].map((s) => (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => setSortBy(s.key)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    sortBy === s.key
                      ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Filter Row 2: Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
            <button
              type="button"
              onClick={() => {
                setCategoryFilter('all');
                setVisibleCount(6);
              }}
              className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-bold border transition-colors ${
                categoryFilter === 'all'
                  ? 'bg-pink-600 border-pink-600 text-white'
                  : 'bg-card border-border text-muted-foreground hover:border-pink-500/50 hover:text-foreground'
              }`}
            >
              {isTamil ? 'அனைத்துப் பிரிவுகள்' : 'All Categories'}
            </button>

            {CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => {
                  setCategoryFilter(cat.slug);
                  setVisibleCount(6);
                }}
                className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-bold border transition-colors ${
                  categoryFilter === cat.slug
                    ? 'bg-pink-600 border-pink-600 text-white'
                    : 'bg-card border-border text-muted-foreground hover:border-pink-500/50 hover:text-foreground'
                }`}
              >
                {isTamil ? cat.nameTa : cat.nameEn}
              </button>
            ))}
          </div>

          {/* Grid */}
          {visibleFeed.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
              {isTamil
                ? 'இந்தப் பிரிவில் தற்போது செய்திகள் இல்லை. வேறு பிரிவைத் தேர்ந்தெடுக்கவும்.'
                : 'No stories match this filter yet. Select another category above.'}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleFeed.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          )}

          {remainingCount > 0 && (
            <div className="flex justify-center pt-4">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 6)}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-card hover:border-pink-500 px-6 py-3 text-sm font-bold text-foreground hover:text-pink-600 dark:hover:text-pink-400 transition-colors"
              >
                <span>
                  {isTamil
                    ? `மேலும் செய்திகளைப் பார்க்க (மீதம் ${remainingCount})`
                    : `Load More Articles (${remainingCount} remaining)`}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 2: FEATURES & PERSPECTIVES */}
      <section className="py-12 bg-white dark:bg-[#070A10] border-b border-border/80">
        <div className="container mx-auto px-4 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b-2 border-slate-900 dark:border-slate-100">
            <div className="space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-pink-600 dark:text-pink-400">
                {isTamil ? 'ஆழமான அலசல்கள்' : 'FEATURES & ANALYSIS'}
              </span>
              <h2 className="font-serif font-black text-2xl sm:text-3xl lg:text-4xl text-foreground tracking-tight">
                {isTamil ? 'சிறப்புக் கட்டுரைகள்' : 'In-Depth Reports & Features'}
              </h2>
              <p className="text-sm text-muted-foreground">
                {isTamil
                  ? 'சினிமா, அரசியல், விளையாட்டு மற்றும் தொழில்நுட்பப் போக்குகளின் முழுமையான பின்னணி அலசல்கள்.'
                  : 'Long-form reporting on box office shifts, policy debates, sports analytics, and next-gen gadgets.'}
              </p>
            </div>

            <Link
              href={isTamil ? '/tamil/blog' : '/blog'}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-pink-600 dark:text-pink-400 hover:underline shrink-0"
            >
              <span>
                {isTamil
                  ? `அனைத்து ${essays.length} கட்டுரைகளையும் காண்க`
                  : `View all ${essays.length} features`}
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {essays.slice(0, 3).map((essay) => (
              <ArticleCard key={essay.id} article={essay} aspect="16/9" />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: MORNING BRIEFING CTA */}
      <section className="py-14 bg-slate-900 text-white border-b border-slate-800">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto rounded-3xl bg-slate-950 border border-slate-800 p-8 sm:p-10 shadow-2xl relative overflow-hidden">
            <div className="pointer-events-none absolute -left-12 -bottom-12 h-56 w-56 rounded-full bg-pink-600/15 blur-3xl" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-3">
                <div className="flex flex-wrap items-center gap-2.5 text-xs">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-600 px-3 py-1 font-bold uppercase tracking-wider text-white">
                    <Mail className="h-3.5 w-3.5" />
                    {isTamil ? 'காலை செய்தி மடல்' : 'MORNING BRIEFING'}
                  </span>
                  <span className="font-mono text-slate-400">
                    {isTamil ? 'தினமும் காலை 6:00 AM' : 'Daily 6:00 AM Edition'}
                  </span>
                </div>

                <h3 className="font-serif font-black text-2xl sm:text-3xl leading-tight text-white">
                  {isTamil
                    ? 'உலகின் முக்கியச் செய்திகளைக் காலையிலேயே தெரிந்துகொள்ளுங்கள்.'
                    : 'Start Your Morning With the Stories That Matter Most.'}
                </h3>

                <p className="text-sm text-slate-300">
                  {isTamil
                    ? 'சினிமா, அரசியல், விளையாட்டு மற்றும் கேட்ஜெட்ஸ் செய்திகள் — சுருக்கமாகவும் தெளிவாகவும்.'
                    : 'Curated Entertainment, Politics, Sports, Trending, and Gadgets reporting in under 3 minutes a day.'}
                </p>
              </div>

              <div className="lg:col-span-5 space-y-3">
                {memoSubscribed ? (
                  <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm font-semibold text-emerald-300 flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>
                      {isTamil
                        ? 'வெற்றிகரமாக இணைந்துவிட்டீர்கள்!'
                        : 'You are subscribed to the morning briefing.'}
                    </span>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!memoEmail.trim()) return;
                      setMemoSubscribed(true);
                      setMemoEmail('');
                    }}
                    className="flex flex-col sm:flex-row gap-2.5"
                  >
                    <input
                      type="email"
                      required
                      value={memoEmail}
                      onChange={(e) => setMemoEmail(e.target.value)}
                      placeholder={
                        isTamil ? 'மின்னஞ்சல் முகவரி...' : 'Enter your email address...'
                      }
                      className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-pink-500 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="rounded-xl bg-pink-600 hover:bg-pink-700 px-5 py-3 text-sm font-bold text-white transition-colors shrink-0"
                    >
                      {isTamil ? 'இணைக →' : 'Subscribe →'}
                    </button>
                  </form>
                )}
                <p className="text-[11px] text-slate-400">
                  {isTamil
                    ? 'இலவச செய்திச் சேவை • எப்போது வேண்டுமானாலும் விலகலாம்'
                    : 'Free daily newsletter. Unsubscribe anytime.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
