'use client';

import { ArrowUp, Globe, Rss } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SITE_CONFIG } from '@/lib/site-config';
import { EditionLang } from '@/lib/types';

export function SiteFooter({ lang }: { lang?: EditionLang }) {
  const pathname = usePathname() || '/';
  const activeLang: EditionLang = lang ?? (pathname.startsWith('/tamil') ? 'ta' : 'en');
  const isTamil = activeLang === 'ta';

  return (
    <footer className="bg-ink-900 text-ink-100 border-t border-ink-800 mt-16 transition-colors print:hidden">
      {/* Middle 5-Column Directory */}
      <div className="container mx-auto px-4 py-14 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10">
        <div className="col-span-2 space-y-4">
          <Link href={isTamil ? '/tamil' : '/'} className="inline-flex items-center gap-1.5">
            <span className="font-serif font-black text-2xl text-white">
              Media <span className="text-pink-500">For News</span>
            </span>
            <span className="w-2 h-2 rounded-full bg-pink-500" />
          </Link>
          <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
            {isTamil
              ? 'சினிமா, அரசியல், விளையாட்டு, டிரெண்டிங் மற்றும் தொழில்நுட்பச் செய்திகளைத் துல்லியமாக வழங்கும் தமிழ் செய்தித்தளம்.'
              : 'Independent journalism covering Entertainment, Politics, Sports, Trending stories, Gadgets, Business, and World news.'}
          </p>
          <div className="flex items-center gap-2.5 pt-1">
            {[
              {
                label: 'RSS Feed',
                href: isTamil ? '/tamil/feed.xml' : '/feed.xml',
                icon: Rss,
              },
            ].map((soc) => {
              const Icon = soc.icon;
              return (
                <Link
                  key={soc.label}
                  href={soc.href}
                  aria-label={soc.label}
                  className="w-9 h-9 rounded-full border border-slate-700 bg-ink-800 hover:border-pink-500 hover:bg-pink-600 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </Link>
              );
            })}
          </div>
        </div>

        {/* Column 3: Categories */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-pink-400">
            {isTamil ? 'செய்திப் பிரிவுகள்' : 'NEWS DESKS'}
          </h3>
          <ul className="space-y-2 text-sm text-slate-300">
            {(isTamil
              ? [
                  { label: 'சினிமா & பொழுதுபோக்கு', href: '/tamil/category/entertainment' },
                  { label: 'அரசியல்', href: '/tamil/category/politics' },
                  { label: 'விளையாட்டு', href: '/tamil/category/sports' },
                  { label: 'டிரெண்டிங்', href: '/tamil/category/trending' },
                  { label: 'கேட்ஜெட்ஸ் & டெக்', href: '/tamil/category/gadgets' },
                  { label: 'வணிகம் & உலகம்', href: '/tamil/category/business' },
                ]
              : [
                  { label: 'Entertainment', href: '/category/entertainment' },
                  { label: 'Politics', href: '/category/politics' },
                  { label: 'Sports', href: '/category/sports' },
                  { label: 'Trending', href: '/category/trending' },
                  { label: 'Gadgets & Tech', href: '/category/gadgets' },
                  { label: 'Business & World', href: '/category/business' },
                ]
            ).map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-pink-400 transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Editions & Sections */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-pink-400">
            {isTamil ? 'பதிப்புகள்' : 'EDITIONS & SECTIONS'}
          </h3>
          <ul className="space-y-2 text-sm text-slate-300">
            <li>
              <Link href="/" className="hover:text-pink-400 transition-colors inline-flex items-center gap-1.5">
                <Globe className="h-3.5 w-3.5 text-pink-400" />
                English
              </Link>
            </li>
            <li>
              <Link href="/tamil" className="hover:text-pink-400 transition-colors font-tamil inline-flex items-center gap-1.5">
                <Globe className="h-3.5 w-3.5 text-pink-400" />
                தமிழ்
              </Link>
            </li>
            <li>
              <Link
                href={isTamil ? '/tamil/blog' : '/blog'}
                className="hover:text-pink-400 transition-colors"
              >
                {isTamil ? 'சிறப்புக் கட்டுரைகள்' : 'Features & Analysis'}
              </Link>
            </li>
            <li>
              <Link
                href={isTamil ? '/tamil/category/trending' : '/category/trending'}
                className="hover:text-pink-400 transition-colors"
              >
                {isTamil ? 'டிரெண்டிங்' : 'Trending Now'}
              </Link>
            </li>
            <li>
              <Link
                href={isTamil ? '/tamil/feed.xml' : '/feed.xml'}
                className="hover:text-pink-400 transition-colors"
              >
                RSS Feed
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 5: Publication */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-pink-400">
            {isTamil ? 'நிறுவனம்' : 'PUBLICATION'}
          </h3>
          <ul className="space-y-2 text-sm text-slate-300">
            <li>
              <Link href="/about" className="hover:text-pink-400 transition-colors">
                {isTamil ? 'எங்களைப் பற்றி' : 'About & Editorial Policy'}
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-pink-400 transition-colors">
                {isTamil ? 'தனியுரிமைக் கொள்கை' : 'Privacy Policy'}
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-pink-400 transition-colors">
                {isTamil ? 'விதிமுறைகள்' : 'Terms of Service'}
              </Link>
            </li>
            <li>
              <Link
                href={isTamil ? '/tamil/saved' : '/saved'}
                className="text-pink-400 hover:text-pink-300 font-semibold transition-colors"
              >
                {isTamil ? 'சேமித்த கட்டுரைகள்' : 'Your Saved Articles'}
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="bg-ink-950 border-t border-ink-800 py-5 px-4 text-xs text-slate-400">
        <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© 2026 {SITE_CONFIG.name} Media Group. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link
              href={isTamil ? '/tamil/feed.xml' : '/feed.xml'}
              className="hover:text-pink-400 transition-colors"
            >
              RSS Feed
            </Link>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1 hover:text-pink-400 transition-colors"
            >
              <span>{isTamil ? 'மேலே செல்ல' : 'Back to top'}</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
