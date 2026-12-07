import { getDeletedSlugs, getStoredCategories, getStoredSettings, readJsonFile } from './admin-store';
import { bodyWordCount } from './articles';
import { ENGLISH_ARTICLES } from './data/english-articles';
import { TAMIL_ARTICLES } from './data/tamil-articles';
import { CategoryMeta, CategorySlug, EditionLang, NewsArticle } from './types';

function readLiveJson(lang: EditionLang): NewsArticle[] {
  const fileName = lang === 'ta' ? 'tamil-news.json' : 'english-news.json';
  const parsed = readJsonFile<NewsArticle[]>(fileName, []);
  if (!Array.isArray(parsed)) return [];
  return parsed.filter((item): item is NewsArticle => Boolean(item?.slug && item?.title && item?.lang === lang));
}

export function getServerArticlesByLang(lang: EditionLang): NewsArticle[] {
  const live = readLiveJson(lang);
  const base = lang === 'ta' ? TAMIL_ARTICLES : ENGLISH_ARTICLES;
  const deleted = new Set(getDeletedSlugs());
  const seen = new Set<string>();
  const merged: NewsArticle[] = [];

  for (const item of [...live, ...base]) {
    if (deleted.has(item.slug)) continue;
    if (!seen.has(item.slug)) {
      seen.add(item.slug);
      merged.push(item);
    }
  }

  return merged
    .map((a) => ({
      ...a,
      // A credit means the stored cover is another publisher's photo: use our card.
      ...(a.coverCredit
        ? { coverImage: `/covers/${a.lang}/${a.slug}`, coverCredit: undefined, coverAlt: a.title }
        : {}),
      authorId: 'editorial-desk',
      readTimeMinutes: Math.max(1, Math.round(bodyWordCount(a) / 200)),
      // "Verified Report" was stamped on stories nobody verified.
      entities: a.entities.filter((e) => e.label !== 'Status' && e.label !== 'நிலை'),
    }))
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
}

export function getServerCategories(): CategoryMeta[] {
  return getStoredCategories();
}

export function getServerSettings() {
  return getStoredSettings();
}

export function getServerArticleBySlug(slug: string, lang: EditionLang): NewsArticle | undefined {
  return getServerArticlesByLang(lang).find((a) => a.slug === slug);
}

export function getServerArticlesByCategory(
  category: CategorySlug,
  lang: EditionLang
): NewsArticle[] {
  return getServerArticlesByLang(lang).filter((a) => a.category === category);
}
