'use client';

import {
  ArrowRight,
  Bookmark,
  Check,
  ChevronRight,
  Clock,
  Copy,
  Eye,
  Globe,
  HelpCircle,
  MessageSquare,
} from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { getArticleUrl, getRelatedArticles } from '@/lib/articles';
import { getAuthor } from '@/lib/authors';
import { NewsArticle } from '@/lib/types';
import { useNewsroom } from './NewsroomProvider';

interface CommentEntry {
  id: string;
  name: string;
  text: string;
  time: string;
}

export function ArticleDetailView({ article }: { article: NewsArticle }) {
  const isTamil = article.lang === 'ta';
  const author = getAuthor(article.authorId);
  const { isSaved, toggleSaveArticle, getEditionArticles } = useNewsroom();
  const related = getRelatedArticles(article, 3, getEditionArticles(article.lang));
  const saved = isSaved(article.id);

  const [copied, setCopied] = useState(false);
  const [comments, setComments] = useState<CommentEntry[]>([]);
  const [commentName, setCommentName] = useState('');
  const [commentEmail, setCommentEmail] = useState('');
  const [commentBody, setCommentBody] = useState('');
  const [commentNotice, setCommentNotice] = useState(false);

  const homeHref = isTamil ? '/tamil' : '/';
  const categoryHref = isTamil
    ? `/tamil/category/${article.category}`
    : `/category/${article.category}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentName.trim() || !commentBody.trim()) return;
    setComments((prev) => [
      {
        id: `${Date.now()}`,
        name: commentName.trim(),
        text: commentBody.trim(),
        time: isTamil ? 'இப்போது' : 'Just now',
      },
      ...prev,
    ]);
    setCommentName('');
    setCommentEmail('');
    setCommentBody('');
    setCommentNotice(true);
    setTimeout(() => setCommentNotice(false), 3500);
  };

  return (
    <article
      lang={isTamil ? 'ta' : 'en'}
      className={`py-8 lg:py-12 ${isTamil ? 'font-tamil' : ''}`}
    >
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="text-xs text-muted-foreground flex items-center gap-1.5 mb-6 flex-wrap"
        >
          <Link href={homeHref} className="hover:text-pink-600 dark:hover:text-pink-400">
            {isTamil ? 'முகப்பு' : 'Home'}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href={categoryHref} className="hover:text-pink-600 dark:hover:text-pink-400">
            {article.categoryLabel}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-foreground font-medium line-clamp-1">{article.title}</span>
        </nav>

        {/* Article Header */}
        <header className="space-y-4 max-w-4xl">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={categoryHref}
              className="rounded-full bg-pink-600 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white"
            >
              {article.categoryLabel}
            </Link>
            {article.isBreaking && (
              <span className="rounded-full bg-amber-500/15 border border-amber-500/30 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-300">
                {isTamil ? 'முக்கிய செய்தி' : 'Breaking'}
              </span>
            )}
          </div>

          <h1 className="aeo-headline font-serif font-black text-3xl sm:text-4xl lg:text-5xl leading-[1.16] text-foreground tracking-tight">
            {article.title}
          </h1>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            {article.excerpt}
          </p>

          {article.translationPath ? (
            <Link
              href={article.translationPath}
              hrefLang={isTamil ? 'en' : 'ta'}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-pink-600 hover:text-pink-700 dark:text-pink-400 dark:hover:text-pink-300"
            >
              <Globe className="h-4 w-4" />
              {isTamil ? 'இந்தச் செய்தியை ஆங்கிலத்தில் படிக்க' : 'Read this story in Tamil'}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          ) : null}

          <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-border">
            <div className="flex items-center gap-3">
              <img
                src={author.avatar}
                alt={isTamil ? author.nameTa : author.name}
                className="w-11 h-11 rounded-full object-cover border-2 border-pink-500/40"
              />
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-foreground">
                    {isTamil ? author.nameTa : author.name}
                  </span>
                  <span className="rounded bg-pink-500/10 px-1.5 py-0.5 text-[10px] font-bold uppercase text-pink-600 dark:text-pink-400">
                    {isTamil ? 'செய்தியாளர்' : 'Staff'}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground mt-0.5">
                  <time dateTime={article.publishedAt}>
                    {article.displayDate} · {article.displayTime}
                  </time>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {article.readTimeMinutes} {isTamil ? 'நிமிட வாசிப்பு' : 'min read'}
                  </span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1">
                    <Eye className="h-3 w-3" />
                    {article.views}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => toggleSaveArticle(article.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors ${
                  saved
                    ? 'border-pink-600 bg-pink-600 text-white'
                    : 'border-border bg-card hover:border-pink-500 text-foreground'
                }`}
              >
                <Bookmark className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`} />
                <span>
                  {saved
                    ? isTamil
                      ? 'சேமிக்கப்பட்டது'
                      : 'Saved'
                    : isTamil
                      ? 'சேமிக்க'
                      : 'Save Story'}
                </span>
              </button>

              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card hover:border-pink-500 px-3 py-2 text-xs font-semibold text-foreground transition-colors"
                aria-label="Copy article link"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    <span>{isTamil ? 'நகலெடுக்கப்பட்டது' : 'Copied'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{isTamil ? 'பகிர்' : 'Share Link'}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </header>

        {/* Hero Cover */}
        <div className="relative aspect-[21/9] w-full max-w-5xl rounded-2xl overflow-hidden bg-muted my-8 shadow-xl border border-border group">
          <img
            src={article.coverImage}
            alt={article.coverAlt}
            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
          {article.coverCredit ? (
            <span className="absolute top-3 right-3 rounded bg-black/65 px-2 py-1 text-[10px] font-medium text-white/90">
              {isTamil ? 'படம்' : 'Photo'}: {article.coverCredit}
            </span>
          ) : null}
          <div className="absolute bottom-5 left-5 right-5 flex flex-col gap-2">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-pink-600 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
              {article.categoryLabel} · MEDIA FOR NEWS
            </span>
            <p className="hidden sm:block font-serif font-bold text-lg text-white line-clamp-1">
              {article.title}
            </p>
          </div>
        </div>

        {/* Main 2-Column Article Body & Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-8 items-start">
          {/* Left Content */}
          <div className="lg:col-span-8 space-y-6">
            {/* Story Summary Box (speakable selector preserved silently for schema) */}
            <div className="p-5 rounded-2xl bg-card border-l-4 border-l-pink-600 border-y border-r border-border shadow-sm space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-pink-600 dark:text-pink-400">
                {isTamil ? 'செய்திச் சுருக்கம்' : 'At a Glance'}
              </div>
              <p className="aeo-direct-answer text-sm sm:text-base text-foreground leading-relaxed font-medium">
                {article.directAnswer}
              </p>
            </div>

            {/* Key Takeaways */}
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-border space-y-3">
              <h2 className="font-serif font-bold text-lg text-foreground">
                {isTamil ? 'முக்கிய அம்சங்கள்' : 'Key Highlights'}
              </h2>
              <ul className="space-y-2 text-sm text-foreground/90">
                {article.keyTakeaways.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-pink-600 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Fact Sheet Table */}
            {article.entities.length > 0 && (
              <div className="overflow-hidden rounded-2xl border border-border bg-card">
                <div className="bg-muted/60 px-5 py-3 border-b border-border text-xs font-bold uppercase tracking-wider text-foreground">
                  {isTamil ? 'முக்கியத் தகவல்கள்' : 'Key Facts'}
                </div>
                <table className="w-full text-sm text-left">
                  <tbody className="divide-y divide-border">
                    {article.entities.map((ent) => (
                      <tr key={ent.label}>
                        <th className="py-3 px-5 font-semibold text-muted-foreground w-2/5">
                          {ent.label}
                        </th>
                        <td className="py-3 px-5 font-semibold text-foreground">{ent.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Main Narrative Sections */}
            <div className="space-y-6 pt-2">
              {article.sections.map((sec, idx) => (
                <section key={sec.heading} id={`section-${idx}`} className="space-y-3 scroll-mt-24">
                  <h2 className="font-serif font-black text-2xl text-foreground tracking-tight">
                    {sec.heading}
                  </h2>
                  {sec.paragraphs.map((p, pIdx) => (
                    <p key={pIdx} className="text-base text-foreground/90 leading-relaxed">
                      {p}
                    </p>
                  ))}
                </section>
              ))}
            </div>

            {/* FAQ Section (Matches FAQPage JSON-LD) */}
            {article.faqs.length > 0 && (
              <section id="section-faq" className="pt-4 space-y-4 scroll-mt-24">
                <h2 className="flex items-center gap-2 font-serif font-black text-2xl text-foreground">
                  <HelpCircle className="h-5 w-5 text-pink-600 dark:text-pink-400" />
                  <span>
                    {isTamil ? 'அடிக்கடி கேட்கப்படும் கேள்விகள்' : 'Frequently Asked Questions'}
                  </span>
                </h2>
                <div className="space-y-3">
                  {article.faqs.map((faq) => (
                    <div
                      key={faq.question}
                      className="rounded-2xl border border-border bg-card p-5 space-y-2"
                    >
                      <h3 className="font-serif font-bold text-base text-foreground">
                        {faq.question}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Sources the report was compiled from */}
            {article.sources?.length ? (
              <section id="section-sources" className="pt-4 space-y-3 scroll-mt-24">
                <h2 className="font-serif font-black text-2xl text-foreground">
                  {isTamil ? 'செய்தி ஆதாரங்கள்' : 'Sources'}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {isTamil
                    ? 'இந்தச் செய்தி கீழ்க்காணும் வெளியீடுகளின் அறிக்கைகளிலிருந்து தொகுக்கப்பட்டது.'
                    : 'This report was compiled from reporting by the following publications.'}
                </p>
                <ul className="space-y-1.5 text-sm">
                  {article.sources.map((src) => (
                    <li key={src.url}>
                      <a
                        href={src.url}
                        target="_blank"
                        rel="nofollow noopener noreferrer"
                        className="text-pink-600 hover:underline dark:text-pink-400"
                      >
                        {src.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {/* Tags */}
            <div className="pt-4 flex flex-wrap items-center gap-2">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border bg-muted/60 px-3 py-1 text-xs font-medium text-muted-foreground"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Author Card */}
            <div className="mt-8 p-6 rounded-2xl border border-border bg-card flex flex-col sm:flex-row gap-5 items-start">
              <img
                src={author.avatar}
                alt={isTamil ? author.nameTa : author.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-pink-500/40 shrink-0"
              />
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-serif font-bold text-lg text-foreground">
                    {isTamil ? author.nameTa : author.name}
                  </h3>
                  <span className="rounded-full bg-pink-600/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-pink-600 dark:text-pink-400">
                    {isTamil ? author.roleTa : author.role}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {isTamil ? author.bioTa : author.bio}
                </p>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1 text-xs font-bold text-pink-600 dark:text-pink-400 hover:underline"
                >
                  <span>
                    {isTamil ? 'ஆசிரியர் குழு விவரம்' : 'About Media For News Editorial Desk'}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Comments */}
            <div className="mt-10 pt-8 border-t border-border space-y-6">
              <div className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-pink-600 dark:text-pink-400" />
                <h2 className="font-serif font-bold text-xl text-foreground">
                  {isTamil
                    ? `வாசகர் கருத்துகள் (${comments.length})`
                    : `Comments (${comments.length})`}
                </h2>
              </div>

              {comments.length > 0 && (
                <div className="space-y-3">
                  {comments.map((c) => (
                    <div key={c.id} className="rounded-2xl border border-border bg-card p-4 space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-foreground">{c.name}</span>
                        <span className="text-muted-foreground">{c.time}</span>
                      </div>
                      <p className="text-sm text-foreground/90">{c.text}</p>
                    </div>
                  ))}
                </div>
              )}

              <form
                onSubmit={handleCommentSubmit}
                className="rounded-2xl border border-border bg-card p-5 space-y-4"
              >
                <h3 className="font-semibold text-sm text-foreground">
                  {isTamil ? 'உங்கள் கருத்தைப் பதிவிடவும்' : 'Leave a Comment'}
                </h3>
                {commentNotice && (
                  <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-500">
                    {isTamil ? 'உங்கள் கருத்து இணைக்கப்பட்டது!' : 'Comment posted!'}
                  </div>
                )}
                <textarea
                  rows={3}
                  required
                  value={commentBody}
                  onChange={(e) => setCommentBody(e.target.value)}
                  placeholder={isTamil ? 'உங்கள் கருத்தை இங்கே எழுதுங்கள்...' : 'Share your thoughts...'}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground focus:border-pink-500 focus:outline-none"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={commentName}
                    onChange={(e) => setCommentName(e.target.value)}
                    placeholder={isTamil ? 'உங்கள் பெயர் *' : 'Your Name *'}
                    className="rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-pink-500 focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    value={commentEmail}
                    onChange={(e) => setCommentEmail(e.target.value)}
                    placeholder={isTamil ? 'மின்னஞ்சல் (ரகசியம்) *' : 'Email Address (Private) *'}
                    className="rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-pink-500 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-xl bg-pink-600 hover:bg-pink-700 px-5 py-2.5 text-xs font-bold text-white transition-colors"
                >
                  {isTamil ? 'கருத்தைச் சமர்ப்பி' : 'Post Comment'}
                </button>
              </form>
            </div>
          </div>

          {/* Right Sticky Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            {/* Table of Contents */}
            <div className="bg-card border border-border rounded-xl p-5 shadow-sm space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-pink-600 dark:text-pink-400">
                {isTamil ? 'செய்திப் பிரிவுகள்' : 'In This Story'}
              </h3>
              <ul className="space-y-2 text-xs text-muted-foreground">
                {article.sections.map((sec, idx) => (
                  <li key={sec.heading}>
                    <a
                      href={`#section-${idx}`}
                      className="hover:text-pink-600 dark:hover:text-pink-400 transition-colors block py-0.5"
                    >
                      {idx + 1}. {sec.heading}
                    </a>
                  </li>
                ))}
                {article.faqs.length > 0 && (
                  <li>
                    <a
                      href="#section-faq"
                      className="hover:text-pink-600 dark:hover:text-pink-400 transition-colors block py-0.5"
                    >
                      {article.sections.length + 1}.{' '}
                      {isTamil ? 'கேள்வி - பதில்கள்' : 'Frequently Asked Questions'}
                    </a>
                  </li>
                )}
              </ul>
            </div>

            {/* Related Stories (Strictly same language) */}
            <div className="bg-card border border-border rounded-xl p-5 shadow-sm space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
                {isTamil ? 'தொடர்புடைய செய்திகள்' : `More in ${article.categoryLabel}`}
              </h3>
              <div className="space-y-3">
                {related.map((rel) => (
                  <Link
                    key={rel.id}
                    href={getArticleUrl(rel)}
                    className="group flex items-start gap-3 pb-3 border-b border-border/70 last:border-b-0 last:pb-0"
                  >
                    <img
                      src={rel.coverImage}
                      alt={rel.coverAlt}
                      className="w-16 h-16 rounded-lg object-cover shrink-0 border border-border"
                    />
                    <div className="min-w-0 space-y-1">
                      <span className="text-[10px] font-bold uppercase text-pink-600 dark:text-pink-400">
                        {rel.categoryLabel}
                      </span>
                      <h4 className="font-serif font-bold text-xs leading-snug text-foreground group-hover:text-pink-600 dark:group-hover:text-pink-400 line-clamp-2 transition-colors">
                        {rel.title}
                      </h4>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Newsletter Promo Card */}
            <div className="bg-gradient-to-br from-ink-900 to-ink-950 text-white rounded-xl p-5 border border-ink-800 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-pink-400">
                {isTamil ? 'காலை செய்தி மடல்' : 'DAILY BRIEFING'}
              </div>
              <h4 className="font-serif font-bold text-lg leading-snug">
                {isTamil
                  ? 'முக்கியச் செய்திகளைத் தினமும் காலையில் பெறுங்கள்'
                  : 'Get Daily Top Stories Straight to Your Inbox'}
              </h4>
              <p className="text-xs text-slate-300">
                {isTamil
                  ? 'சினிமா, அரசியல், விளையாட்டு மற்றும் கேட்ஜெட்ஸ் செய்திகளின் தினசரி தொகுப்பு.'
                  : 'Breaking coverage across Entertainment, Politics, Sports, Trending, and Gadgets.'}
              </p>
              <a
                href="#newsletter-signup"
                className="inline-flex items-center gap-1.5 rounded-lg bg-pink-600 hover:bg-pink-700 px-4 py-2 text-xs font-bold text-white transition-colors"
              >
                <span>{isTamil ? 'இலவசமாக இணைய' : 'Subscribe Free'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
