'use client';

import { Bookmark, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { EditionLang } from '@/lib/types';
import { ArticleCard } from './ArticleCard';
import { useNewsroom } from './NewsroomProvider';

export function SavedArticlesView({ lang }: { lang: EditionLang }) {
  const isTamil = lang === 'ta';
  const { savedIds, clearSaved, getEditionArticles } = useNewsroom();
  const editionPool = getEditionArticles(lang);
  const savedArticles = editionPool.filter((a) => savedIds.includes(a.id));

  return (
    <main className={`flex-1 py-10 sm:py-14 ${isTamil ? 'font-tamil' : ''}`}>
      <div className="container mx-auto px-4 max-w-6xl space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border pb-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-600/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-pink-600 dark:text-pink-400">
              <Bookmark className="h-3.5 w-3.5" />
              {isTamil ? 'சேமித்த செய்திகள்' : 'READING LIST'}
            </span>
            <h1 className="font-serif font-black text-3xl sm:text-4xl text-foreground tracking-tight">
              {isTamil ? 'சேமிக்கப்பட்ட கட்டுரைகள்' : 'Your Saved Articles'}
            </h1>
            <p className="text-sm text-muted-foreground">
              {isTamil
                ? 'நீங்கள் பின்னர் படிக்கச் சேமித்த தமிழ் செய்திகள் மற்றும் கட்டுரைகள்.'
                : 'Stories you bookmarked for later reading.'}
            </p>
          </div>

          {savedArticles.length > 0 && (
            <button
              type="button"
              onClick={() => clearSaved(savedArticles.map((a) => a.id))}
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card hover:border-pink-500 px-4 py-2 text-xs font-bold text-foreground transition-colors self-start sm:self-auto"
            >
              <Trash2 className="h-3.5 w-3.5 text-pink-600 dark:text-pink-400" />
              <span>{isTamil ? 'அனைத்தையும் நீக்கு' : 'Clear All'}</span>
            </button>
          )}
        </div>

        {savedArticles.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-border bg-card p-12 text-center space-y-4">
            <Bookmark className="h-10 w-10 text-pink-600/70 mx-auto" />
            <h2 className="font-serif font-bold text-xl text-foreground">
              {isTamil
                ? 'சேமிக்கப்பட்ட தமிழ் செய்திகள் எதுவும் இல்லை'
                : 'No saved English articles yet'}
            </h2>
            <p className="text-sm text-muted-foreground max-w-md mx-auto">
              {isTamil
                ? 'எந்தவொரு தமிழ் செய்தி அட்டையிலும் உள்ள புக்மார்க் பொத்தானை அழுத்திப் பின்னர் படிக்கச் சேமிக்கலாம்.'
                : 'Tap the bookmark icon on any English news card or article to save it here for offline-ready reading.'}
            </p>
            <Link
              href={isTamil ? '/tamil' : '/'}
              className="inline-flex rounded-xl bg-pink-600 hover:bg-pink-700 px-5 py-2.5 text-sm font-bold text-white transition-colors"
            >
              {isTamil ? 'தமிழ் செய்திகளைப் பார்க்க' : 'Explore Latest News'}
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
