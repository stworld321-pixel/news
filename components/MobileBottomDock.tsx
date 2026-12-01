'use client';

import { Bookmark, Flame, Home, Newspaper, Search, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useNewsroom } from './NewsroomProvider';

export function MobileBottomDock() {
  const pathname = usePathname() || '/';
  const isTamil = pathname.startsWith('/tamil');
  const { savedIds, setIsSearchOpen } = useNewsroom();

  const items = isTamil
    ? [
        { label: 'முகப்பு', href: '/tamil', icon: Home, active: pathname === '/tamil' },
        {
          label: 'சினிமா',
          href: '/tamil/category/entertainment',
          icon: Sparkles,
          active: pathname.includes('/entertainment'),
        },
        {
          label: 'டிரெண்டிங்',
          href: '/tamil/trending',
          icon: Flame,
          active: pathname.includes('/trending'),
        },
        {
          label: 'கட்டுரை',
          href: '/tamil/blog',
          icon: Newspaper,
          active: pathname.startsWith('/tamil/blog'),
        },
      ]
    : [
        { label: 'Home', href: '/', icon: Home, active: pathname === '/' },
        {
          label: 'News',
          href: '/news',
          icon: Newspaper,
          active: pathname.startsWith('/news'),
        },
        {
          label: 'Trending',
          href: '/trending',
          icon: Flame,
          active: pathname.startsWith('/trending'),
        },
        {
          label: 'Essays',
          href: '/blog',
          icon: Sparkles,
          active: pathname.startsWith('/blog'),
        },
      ];

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="md:hidden fixed bottom-3 left-4 right-4 z-50 rounded-full border border-border/80 bg-card/90 backdrop-blur-xl shadow-2xl px-3 py-2 print:hidden"
    >
      <div className="flex items-center justify-around">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-0.5 px-2 py-1 text-[10px] font-semibold transition-colors ${
                item.active ? 'text-pink-600 dark:text-pink-400' : 'text-muted-foreground'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </Link>
          );
        })}

        <button
          type="button"
          onClick={() => setIsSearchOpen(true)}
          className="flex flex-col items-center gap-0.5 px-2 py-1 text-[10px] font-semibold text-muted-foreground hover:text-pink-600"
        >
          <Search className="h-4 w-4" />
          <span>{isTamil ? 'தேடு' : 'Search'}</span>
        </button>

        <Link
          href={isTamil ? '/tamil/saved' : '/saved'}
          className={`relative flex flex-col items-center gap-0.5 px-2 py-1 text-[10px] font-semibold transition-colors ${
            pathname.endsWith('/saved')
              ? 'text-pink-600 dark:text-pink-400'
              : 'text-muted-foreground'
          }`}
        >
          <Bookmark className="h-4 w-4" />
          <span>{isTamil ? 'சேமிப்பு' : 'Saved'}</span>
          {savedIds.length > 0 && (
            <span className="absolute -top-0.5 right-0.5 min-w-[16px] h-4 rounded-full bg-pink-600 px-1 text-[9px] font-bold text-white flex items-center justify-center">
              {savedIds.length}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
}
