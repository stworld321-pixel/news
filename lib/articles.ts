import {
  ENGLISH_ARTICLES,
  ENGLISH_LIVE_WIRE,
  ENGLISH_RADAR_EVENTS,
} from './data/english-articles';
import {
  TAMIL_ARTICLES,
  TAMIL_LIVE_WIRE,
  TAMIL_RADAR_EVENTS,
} from './data/tamil-articles';
import { EditionLang, LiveWireItem, NewsArticle, RadarEvent } from './types';

export function getArticlesByLang(lang: EditionLang, overridePool?: NewsArticle[]): NewsArticle[] {
  if (overridePool && overridePool.length > 0) {
    return overridePool.filter((a) => a.lang === lang);
  }
  return lang === 'ta' ? TAMIL_ARTICLES : ENGLISH_ARTICLES;
}

export function getLiveWireByLang(lang: EditionLang): LiveWireItem[] {
  return lang === 'ta' ? TAMIL_LIVE_WIRE : ENGLISH_LIVE_WIRE;
}

export function getRadarEventsByLang(lang: EditionLang): RadarEvent[] {
  return lang === 'ta' ? TAMIL_RADAR_EVENTS : ENGLISH_RADAR_EVENTS;
}

export function getBreakingHeadlines(
  lang: EditionLang,
  overridePool?: NewsArticle[]
): NewsArticle[] {
  const pool = getArticlesByLang(lang, overridePool);
  const breaking = pool.filter((a) => a.isBreaking);
  return breaking.length > 0 ? breaking.slice(0, 8) : pool.slice(0, 8);
}

export function getEssaysByLang(lang: EditionLang, overridePool?: NewsArticle[]): NewsArticle[] {
  return getArticlesByLang(lang, overridePool).filter((a) => a.kind === 'essay');
}

export function getRelatedArticles(
  article: NewsArticle,
  limit = 3,
  overridePool?: NewsArticle[]
): NewsArticle[] {
  const pool = getArticlesByLang(article.lang, overridePool).filter((a) => a.id !== article.id);
  const sameCategory = pool.filter((a) => a.category === article.category);
  const others = pool.filter((a) => a.category !== article.category);
  return [...sameCategory, ...others].slice(0, limit);
}

export function bodyWordCount(article: NewsArticle): number {
  return article.sections
    .flatMap((s) => s.paragraphs)
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length;
}

/** Too short to be worth indexing: stays readable, but out of search and sitemaps. */
export function isThinArticle(article: NewsArticle): boolean {
  return bodyWordCount(article) < (article.lang === 'ta' ? 100 : 200);
}

export function getArticleUrl(article: NewsArticle): string {
  if (article.lang === 'ta') {
    return `/tamil/news/${article.slug}`;
  }
  return article.kind === 'essay' ? `/blog/${article.slug}` : `/news/${article.slug}`;
}

export function searchArticlesByLang(
  query: string,
  lang: EditionLang,
  overridePool?: NewsArticle[]
): NewsArticle[] {
  const q = query.trim().toLowerCase();
  const pool = getArticlesByLang(lang, overridePool);
  if (!q) return pool.slice(0, 8);
  return pool.filter(
    (a) =>
      a.title.toLowerCase().includes(q) ||
      a.excerpt.toLowerCase().includes(q) ||
      a.categoryLabel.toLowerCase().includes(q) ||
      a.tags.some((t) => t.toLowerCase().includes(q))
  );
}
