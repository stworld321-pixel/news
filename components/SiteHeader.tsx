'use client';

import {
  ArrowRight,
  Bookmark,
  ChevronDown,
  Globe,
  Menu,
  Moon,
  Search,
  Sun,
  X,
  Zap,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { getBreakingHeadlines, getArticleUrl } from '@/lib/articles';
import { EditionLang } from '@/lib/types';
import { useNewsroom } from './NewsroomProvider';

interface SiteHeaderProps {
  lang?: EditionLang;
}

export function SiteHeader({ lang }: SiteHeaderProps) {
  const pathname = usePathname() || '/';
  const activeLang: EditionLang = lang ?? (pathname.startsWith('/tamil') ? 'ta' : 'en');
  const isTamil = activeLang === 'ta';

  const { theme, toggleTheme, savedIds, setIsSearchOpen, getEditionArticles } = useNewsroom();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  const editionPool = getEditionArticles(activeLang);
  const breakingArticles = getBreakingHeadlines(activeLang, editionPool);
  const tickerItems = [...breakingArticles, ...breakingArticles];

  const todayLabel = new Intl.DateTimeFormat(isTamil ? 'ta-IN' : 'en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'Asia/Kolkata',
  }).format(new Date());

  const navLinks = isTamil
    ? [
        { label: 'முகப்பு', href: '/tamil', exact: true },
        { label: 'டிரெண்டிங்', href: '/tamil/category/trending', badge: 'HOT' },
        { label: 'சினிமா', href: '/tamil/category/entertainment' },
        { label: 'அரசியல்', href: '/tamil/category/politics' },
        { label: 'விளையாட்டு', href: '/tamil/category/sports' },
        { label: 'கேட்ஜெட்ஸ்', href: '/tamil/category/gadgets' },
      ]
    : [
        { label: 'Home', href: '/', exact: true },
        { label: 'Trending', href: '/category/trending', badge: 'HOT' },
        { label: 'Entertainment', href: '/category/entertainment' },
        { label: 'Politics', href: '/category/politics' },
        { label: 'Sports', href: '/category/sports' },
        { label: 'Gadgets', href: '/category/gadgets' },
      ];

  const moreLinks = isTamil
    ? [
        { label: 'வணிகம் (Business)', href: '/tamil/category/business' },
        { label: 'உலகம் (World)', href: '/tamil/category/world' },
        { label: 'சிறப்புக் கட்டுரைகள் (Essays)', href: '/tamil/blog' },
        { label: 'எங்களைப் பற்றி (About)', href: '/about' },
      ]
    : [
        { label: 'Business & Economy', href: '/category/business' },
        { label: 'World Affairs', href: '/category/world' },
        { label: 'All News Wire', href: '/news' },
        { label: 'Opinion & Essays', href: '/blog' },
        { label: 'About Masthead', href: '/about' },
      ];

  const isActive = (href: string, exact?: boolean) => {
    if (exact) return pathname === href;
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Top Utility Bar */}
      <div className="border-b border-border bg-soft/60 dark:bg-muted/20 text-xs text-muted-foreground transition-colors print:hidden">
        <div className="container mx-auto px-4 py-1.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span suppressHydrationWarning className="truncate font-medium text-foreground/80">{todayLabel}</span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Strict Language Edition Switcher */}
            <div
              className="inline-flex items-center rounded-full border border-border bg-white/80 dark:bg-slate-900/80 p-0.5 text-[11px] font-semibold"
              role="group"
              aria-label="Edition Switcher"
            >
              <Link
                href="/"
                className={`px-2 py-0.5 rounded-full transition-colors ${
                  !isTamil
                    ? 'bg-pink-600 text-white'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                EN
              </Link>
              <Link
                href="/tamil"
                className={`px-2 py-0.5 rounded-full font-tamil transition-colors ${
                  isTamil
                    ? 'bg-pink-600 text-white'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                தமிழ்
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
            >
              <Search className="h-3.5 w-3.5" />
              <span>{isTamil ? 'தேடல்' : 'Search'}</span>
              <kbd className="rounded border border-border bg-background px-1 py-0.5 font-mono text-[10px]">
                ⌘K
              </kbd>
            </button>

            <Link
              href={isTamil ? '/tamil/saved' : '/saved'}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
            >
              <Bookmark className="h-3.5 w-3.5 text-pink-600 dark:text-pink-400" />
              <span>{isTamil ? 'சேமித்தவை' : 'Saved Articles'}</span>
              {savedIds.length > 0 && (
                <span className="rounded-full bg-pink-600 px-1.5 py-0.2 text-[10px] font-bold text-white">
                  {savedIds.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              className="rounded-md p-1 hover:bg-muted text-amber-500 dark:text-amber-400 transition-colors"
              aria-label="Toggle color theme"
              title="Toggle Light/Dark Mode"
            >
              {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5 text-slate-700" />}
            </button>

            <a
              href="#newsletter-signup"
              className="rounded-md bg-pink-600 hover:bg-pink-700 px-2.5 py-1 text-[11px] font-semibold text-white transition-colors"
            >
              {isTamil ? 'சந்தா சேர' : 'Subscribe'}
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Main Header */}
      <header className="sticky top-0 z-50 w-full transition-all duration-300 border-b bg-white/85 dark:bg-[#070A10]/85 backdrop-blur-md border-pink-600/15 py-3 print:hidden">
        <div className="container mx-auto px-4 flex items-center justify-between gap-4">
          {/* Masthead Logo */}
          <Link
            href={isTamil ? '/tamil' : '/'}
            className="flex items-center gap-1.5 shrink-0 group"
          >
            <span className="font-serif font-black text-2xl sm:text-[28px] tracking-tight leading-none text-foreground">
              Media{' '}
              <span className="text-pink-600 dark:text-pink-500">For News</span>
            </span>
            <span
              className="w-2 h-2 rounded-full bg-pink-500 group-hover:scale-125 transition-transform"
              aria-hidden="true"
            />
            {isTamil && (
              <span className="ml-1.5 rounded-full border border-pink-500/30 bg-pink-500/10 px-2 py-0.5 font-tamil text-[10px] font-bold text-pink-600 dark:text-pink-400">
                தமிழ்
              </span>
            )}
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden xl:flex items-center gap-5 text-sm font-medium"
            aria-label={isTamil ? 'முதன்மை வழிசெலுத்தல்' : 'Primary Navigation'}
          >
            {navLinks.map((item) => {
              const active = isActive(item.href, item.exact);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-1 whitespace-nowrap flex items-center gap-1.5 transition-colors ${
                    isTamil ? 'font-tamil text-[13px]' : ''
                  } ${
                    active
                      ? 'text-pink-600 dark:text-pink-400 font-semibold'
                      : 'text-foreground/85 hover:text-pink-600 dark:hover:text-pink-400'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="rounded-full bg-pink-600 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
                      {item.badge}
                    </span>
                  )}
                  {active && (
                    <span className="absolute left-0 right-0 -bottom-1 h-0.5 rounded-full bg-pink-600 dark:bg-pink-500" />
                  )}
                </Link>
              );
            })}

            {/* More Categories Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setMoreOpen(true)}
              onMouseLeave={() => setMoreOpen(false)}
            >
              <button
                type="button"
                onClick={() => setMoreOpen((v) => !v)}
                className={`flex items-center gap-1 py-1 text-foreground/85 hover:text-pink-600 dark:hover:text-pink-400 transition-colors ${
                  isTamil ? 'font-tamil text-[13px]' : ''
                }`}
              >
                <span>{isTamil ? 'மேலும்' : 'More'}</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </button>

              {moreOpen && (
                <div className="absolute left-0 top-full pt-2 w-60 z-50">
                  <div className="rounded-2xl border border-border bg-white dark:bg-slate-900 shadow-2xl p-2 space-y-1">
                    <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                      {isTamil ? 'கூடுதல் பிரிவுகள்' : 'More Desks & Editions'}
                    </div>
                    {moreLinks.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        onClick={() => setMoreOpen(false)}
                        className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-foreground/90 hover:bg-pink-500/10 hover:text-pink-600 dark:hover:text-pink-400 transition-colors"
                      >
                        <span>{sub.label}</span>
                        <ArrowRight className="h-3 w-3 opacity-60" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Separate Language Edition Switch Button */}
            <Link
              href={isTamil ? '/' : '/tamil'}
              className="inline-flex items-center gap-1.5 rounded-full border border-pink-500/30 bg-pink-500/10 hover:bg-pink-600 hover:text-white px-3 py-1.5 text-xs font-bold text-pink-600 dark:text-pink-400 transition-colors whitespace-nowrap"
            >
              <Globe className="h-3.5 w-3.5" />
              <span className={!isTamil ? 'font-tamil' : ''}>
                {isTamil ? 'English' : 'தமிழ்'}
              </span>
            </Link>
          </nav>

          {/* Mobile / Tablet Quick Controls */}
          <div className="flex xl:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className="rounded-lg p-2 text-foreground hover:bg-muted transition-colors"
              aria-label="Open search"
            >
              <Search className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="rounded-lg p-2 text-foreground hover:bg-muted transition-colors"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-border bg-white dark:bg-[#070A10] px-4 py-4 space-y-2 max-h-[80vh] overflow-y-auto">
            {navLinks.map((item) => {
              const active = isActive(item.href, item.exact);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                    active
                      ? 'bg-pink-500/15 text-pink-600 dark:text-pink-400 font-semibold'
                      : 'text-foreground hover:bg-muted'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {item.label}
                    {item.badge && (
                      <span className="rounded-full bg-pink-600 px-2 py-0.5 text-[10px] font-bold text-white">
                        {item.badge}
                      </span>
                    )}
                  </span>
                  {active && <span className="w-2 h-2 rounded-full bg-pink-500" />}
                </Link>
              );
            })}

            <div className="pt-2 border-t border-border space-y-2">
              {moreLinks.map((sub) => (
                <Link
                  key={sub.href}
                  href={sub.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3.5 py-2 text-sm text-foreground/85 hover:bg-muted"
                >
                  <span>{sub.label}</span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                </Link>
              ))}

              <Link
                href={isTamil ? '/' : '/tamil'}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between rounded-xl border border-pink-500/25 bg-pink-500/10 px-3.5 py-2.5 text-sm font-semibold text-pink-600 dark:text-pink-400"
              >
                <span className="flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  {isTamil ? 'English Edition' : 'தமிழ் பதிப்பு'}
                </span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Breaking News Ticker (Strictly language-separated) */}
      <div className="bg-ink-900 text-white border-y border-ink-800 text-xs overflow-hidden print:hidden">
        <div className="container mx-auto px-4 flex items-center">
          <div className="shrink-0 z-10 flex items-center gap-1.5 bg-pink-600 px-3 py-2 font-bold uppercase tracking-wider text-[11px] text-white">
            <Zap className="h-3.5 w-3.5 text-amber-300 animate-pulse" />
            <span>{isTamil ? 'முக்கிய செய்தி' : 'BREAKING'}</span>
          </div>

          <div className="relative flex-1 overflow-hidden ticker-mask py-2 pl-4">
            <div className="flex w-max items-center gap-8 animate-marquee hover:[animation-play-state:paused]">
              {tickerItems.map((article, idx) => (
                <Link
                  key={`${article.id}-${idx}`}
                  href={getArticleUrl(article)}
                  className="inline-flex items-center gap-2 whitespace-nowrap text-slate-200 hover:text-pink-400 transition-colors"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-pink-500 shrink-0" />
                  <span className={isTamil ? 'font-tamil' : ''}>{article.title}</span>
                  <span className="text-slate-500">›</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
