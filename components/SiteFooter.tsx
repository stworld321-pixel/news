'use client';

import { ArrowUp, CheckCircle2, Github, Globe, Linkedin, Rss, Twitter } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { SITE_CONFIG } from '@/lib/site-config';
import { EditionLang } from '@/lib/types';

export function SiteFooter({ lang }: { lang?: EditionLang }) {
  const pathname = usePathname() || '/';
  const activeLang: EditionLang = lang ?? (pathname.startsWith('/tamil') ? 'ta' : 'en');
  const isTamil = activeLang === 'ta';

  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-ink-900 text-ink-100 border-t border-ink-800 mt-16 transition-colors print:hidden">
      {/* Top Newsletter Band */}
      <div
        id="newsletter-signup"
        className="bg-gradient-to-br from-ink-900 via-ink-800 to-ink-900 border-b border-ink-800 py-14 px-4"
      >
        <div className="container mx-auto max-w-4xl text-center space-y-5">
          <span className="inline-flex items-center gap-2 rounded-full border border-pink-500/30 bg-pink-500/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-pink-400">
            {isTamil ? 'தினசரி தமிழ் செய்தி மடல்' : 'THE DAILY NEWSROOM DISPATCH'}
          </span>
          <h2 className="font-serif font-black text-3xl sm:text-4xl text-white tracking-tight">
            {isTamil
              ? 'முக்கிய செய்திகளை உடனுக்குடன் பெறுங்கள்.'
              : 'Never Miss a Breaking Headline.'}
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            {isTamil
              ? 'சினிமா, அரசியல், விளையாட்டு, டிரெண்டிங் மற்றும் கேட்ஜெட்ஸ் செய்திகளின் தொகுப்பு தினமும் காலை உங்கள் இன்பாக்ஸில்.'
              : 'Get verified Entertainment, Politics, Sports, Trending, and Gadgets briefings delivered straight to your inbox every morning.'}
          </p>

          {subscribed ? (
            <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-300">
              <CheckCircle2 className="h-4 w-4" />
              <span>
                {isTamil
                  ? 'நன்றி! Media For News தமிழ் செய்தி மடலில் இணைந்துள்ளீர்கள்.'
                  : 'Subscribed! Welcome to the Media For News daily briefing.'}
              </span>
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-lg mx-auto pt-2"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={
                  isTamil ? 'உங்கள் மின்னஞ்சல் முகவரி...' : 'Enter your email address'
                }
                className="w-full flex-1 rounded-xl border border-slate-700 bg-ink-950 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-pink-500 focus:outline-none"
              />
              <button
                type="submit"
                className="w-full sm:w-auto rounded-xl bg-pink-600 hover:bg-pink-700 px-6 py-3 text-sm font-bold text-white transition-colors shrink-0"
              >
                {isTamil ? 'இணையவும்' : 'Get Dispatch'}
              </button>
            </form>
          )}

          <p className="text-xs text-slate-400">
            {isTamil ? 'எந்த நேரத்திலும் விலகலாம். ' : 'Zero spam. Unsubscribe anytime. '}
            <Link href="/privacy" className="underline hover:text-pink-400">
              {isTamil ? 'தனியுரிமைக் கொள்கை' : 'Privacy Policy'}
            </Link>
          </p>
        </div>
      </div>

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
              { label: 'Twitter', href: 'https://twitter.com', icon: Twitter },
              { label: 'LinkedIn', href: 'https://linkedin.com', icon: Linkedin },
              { label: 'GitHub', href: 'https://github.com', icon: Github },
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
              <Link href="/contact" className="hover:text-pink-400 transition-colors">
                {isTamil ? 'தொடர்பு கொள்ள' : 'Contact Newsroom'}
              </Link>
            </li>
            <li>
              <Link href="/write-for-us" className="hover:text-pink-400 transition-colors">
                {isTamil ? 'பங்களிப்பாளராக இணைய' : 'Write For Us'}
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
            <li>
              <Link href="/admin" className="hover:text-pink-400 transition-colors">
                {isTamil ? 'நிர்வாகப் பலகை (Admin)' : 'Admin Dashboard'}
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
