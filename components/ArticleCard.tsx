'use client';

import { Bookmark, Clock } from 'lucide-react';
import Link from 'next/link';
import { getArticleUrl } from '@/lib/articles';
import { getAuthor } from '@/lib/authors';
import { NewsArticle } from '@/lib/types';
import { useNewsroom } from './NewsroomProvider';

interface ArticleCardProps {
  article: NewsArticle;
  aspect?: '16/10' | '16/9';
}

export function ArticleCard({ article, aspect = '16/10' }: ArticleCardProps) {
  const { isSaved, toggleSaveArticle } = useNewsroom();
  const saved = isSaved(article.id);
  const author = getAuthor(article.authorId);
  const href = getArticleUrl(article);
  const isTamil = article.lang === 'ta';

  return (
    <article className="group flex flex-col bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden hover:border-pink-500/60 hover:shadow-lg transition-all duration-300 font-sans">
      <div
        className={`relative ${
          aspect === '16/9' ? 'aspect-[16/9]' : 'aspect-[16/10]'
        } w-full overflow-hidden bg-slate-100 dark:bg-slate-800 border-b border-border`}
      >
        <Link href={href} className="block w-full h-full">
          <img
            src={article.coverImage}
            alt={article.coverAlt}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </Link>

        <Link
          href={
            isTamil
              ? `/tamil/category/${article.category}`
              : `/category/${article.category}`
          }
          className="absolute top-3 left-3 rounded-full bg-pink-600 hover:bg-pink-700 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm transition-colors"
        >
          {article.categoryLabel}
        </Link>

        <button
          type="button"
          onClick={() => toggleSaveArticle(article.id)}
          aria-label={saved ? 'Remove from saved' : 'Save for later'}
          title={saved ? 'Remove from saved' : 'Save for later'}
          className={`absolute top-3 right-3 p-1.5 rounded-lg backdrop-blur-sm transition-colors z-10 ${
            saved
              ? 'bg-pink-600 text-white'
              : 'bg-black/60 hover:bg-black/80 text-white'
          }`}
        >
          <Bookmark className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="flex-1 p-5 flex flex-col justify-between gap-4">
        <div className="space-y-2.5">
          <div className="flex items-center gap-2 text-[11px] font-semibold">
            <span className="rounded-md bg-pink-500/10 px-2 py-0.5 text-pink-600 dark:text-pink-400">
              {article.kind === 'essay'
                ? isTamil
                  ? 'சிறப்புக் கட்டுரை'
                  : 'Editorial Essay'
                : isTamil
                  ? 'நேரலை செய்தி'
                  : 'News Dispatch'}
            </span>
            {article.isBreaking && (
              <span className="rounded-md bg-amber-500/15 px-2 py-0.5 text-amber-700 dark:text-amber-300">
                {isTamil ? 'முக்கியம்' : 'Breaking'}
              </span>
            )}
          </div>

          <Link href={href} className="block">
            <h3
              className={`font-serif font-bold text-lg leading-snug text-foreground group-hover:text-pink-600 dark:group-hover:text-pink-400 transition-colors line-clamp-2 ${
                isTamil ? 'font-tamil' : ''
              }`}
            >
              {article.title}
            </h3>
          </Link>

          <p
            className={`text-sm text-muted-foreground line-clamp-2 leading-relaxed ${
              isTamil ? 'font-tamil' : ''
            }`}
          >
            {article.excerpt}
          </p>
        </div>

        <div className="pt-3 border-t border-border/70 flex items-center justify-between gap-2 text-xs text-muted-foreground">
          <div className="flex items-center gap-2 min-w-0">
            <img
              src={author.avatar}
              alt={isTamil ? author.nameTa : author.name}
              className="w-6 h-6 rounded-full object-cover shrink-0 border border-border"
            />
            <span className="font-medium text-foreground/90 truncate">
              {isTamil ? author.nameTa : author.name}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <span>{article.displayDate}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {article.readTimeMinutes}
              {isTamil ? ' நி' : 'm'}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
