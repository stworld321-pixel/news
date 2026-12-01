'use client';

import { Search } from 'lucide-react';
import { useState } from 'react';
import { ArticleCard } from '@/components/ArticleCard';
import { useNewsroom } from '@/components/NewsroomProvider';
import { searchArticlesByLang } from '@/lib/articles';
import { EditionLang } from '@/lib/types';

export default function SearchPage() {
  const [edition, setEdition] = useState<EditionLang>('en');
  const [query, setQuery] = useState('');
  const { getEditionArticles } = useNewsroom();

  // Strictly searches ONLY the selected edition — never mixes English & Tamil
  const results = searchArticlesByLang(query, edition, getEditionArticles(edition));

  return (
    <main className="flex-1 py-12">
      <div className="container mx-auto px-4 max-w-6xl space-y-8">
        <div className="space-y-4 border-b border-border pb-6">
          <h1 className="font-serif font-black text-3xl sm:text-4xl text-foreground">
            Search Media For News
          </h1>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-pink-600" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  edition === 'ta'
                    ? 'தமிழ் செய்திகளைத் தேடுங்கள்...'
                    : 'Search Entertainment, Politics, Sports, Trending, Gadgets...'
                }
                className="w-full rounded-xl border border-border bg-card pl-10 pr-4 py-3 text-sm text-foreground focus:border-pink-500 focus:outline-none"
              />
            </div>

            <div className="inline-flex rounded-xl border border-border bg-card p-1 gap-1 shrink-0">
              <button
                type="button"
                onClick={() => setEdition('en')}
                className={`rounded-lg px-4 py-2 text-xs font-bold transition-colors ${
                  edition === 'en'
                    ? 'bg-pink-600 text-white'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                English Only
              </button>
              <button
                type="button"
                onClick={() => setEdition('ta')}
                className={`rounded-lg px-4 py-2 text-xs font-bold font-tamil transition-colors ${
                  edition === 'ta'
                    ? 'bg-pink-600 text-white'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                தமிழ் மட்டும்
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </div>
    </main>
  );
}
