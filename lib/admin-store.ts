import fs from 'node:fs';
import path from 'node:path';
import { CATEGORIES } from './site-config';
import { CategoryMeta, EditionLang, NewsArticle } from './types';

const LIVE_DIR = path.join(process.cwd(), 'data', 'live');
const TMP_LIVE_DIR = '/tmp/mfn-live';

function ensureLiveDir(): string {
  try {
    fs.mkdirSync(LIVE_DIR, { recursive: true });
    fs.accessSync(LIVE_DIR, fs.constants.W_OK);
    return LIVE_DIR;
  } catch {
    fs.mkdirSync(TMP_LIVE_DIR, { recursive: true });
    return TMP_LIVE_DIR;
  }
}

export function readJsonFile<T>(fileName: string, fallback: T): T {
  try {
    const tmpPath = path.join(TMP_LIVE_DIR, fileName);
    if (fs.existsSync(tmpPath)) {
      return JSON.parse(fs.readFileSync(tmpPath, 'utf-8')) as T;
    }
    const filePath = path.join(LIVE_DIR, fileName);
    if (!fs.existsSync(filePath)) return fallback;
    const raw = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeJsonFile<T>(fileName: string, data: T): void {
  const dir = ensureLiveDir();
  const filePath = path.join(dir, fileName);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

export function getDeletedSlugs(): string[] {
  return readJsonFile<string[]>('deleted-slugs.json', []);
}

export function addDeletedSlug(slug: string): void {
  const current = new Set(getDeletedSlugs());
  current.add(slug);
  writeJsonFile('deleted-slugs.json', Array.from(current));
}

export function removeDeletedSlug(slug: string): void {
  const current = getDeletedSlugs().filter((s) => s !== slug);
  writeJsonFile('deleted-slugs.json', current);
}

export function getStoredCategories(): CategoryMeta[] {
  const stored = readJsonFile<CategoryMeta[] | null>('categories.json', null);
  if (Array.isArray(stored) && stored.length > 0) {
    return stored;
  }
  return CATEGORIES;
}

export function saveStoredCategories(categories: CategoryMeta[]): CategoryMeta[] {
  writeJsonFile('categories.json', categories);
  return categories;
}

export interface SiteSettings {
  dailyTargetPerLang: number;
  enableBreakingTicker: boolean;
  editorialEmail: string;
  lastSyncedAt?: string;
}

export const DEFAULT_SETTINGS: SiteSettings = {
  dailyTargetPerLang: 5,
  enableBreakingTicker: true,
  editorialEmail: 'editorial@mediafornews.com',
};

export function getStoredSettings(): SiteSettings {
  return {
    ...DEFAULT_SETTINGS,
    ...readJsonFile<Partial<SiteSettings>>('settings.json', {}),
  };
}

export function saveStoredSettings(next: Partial<SiteSettings>): SiteSettings {
  const merged = { ...getStoredSettings(), ...next };
  writeJsonFile('settings.json', merged);
  return merged;
}

export function getLiveArticlesFile(lang: EditionLang): string {
  return lang === 'ta' ? 'tamil-news.json' : 'english-news.json';
}

export function upsertLiveArticle(article: NewsArticle): NewsArticle {
  const fileName = getLiveArticlesFile(article.lang);
  const existing = readJsonFile<NewsArticle[]>(fileName, []);
  const idx = existing.findIndex((a) => a.slug === article.slug || a.id === article.id);
  if (idx >= 0) {
    existing[idx] = article;
  } else {
    existing.unshift(article);
  }
  writeJsonFile(fileName, existing);
  removeDeletedSlug(article.slug);
  return article;
}

export function deleteArticleBySlug(slug: string, lang: EditionLang): void {
  const fileName = getLiveArticlesFile(lang);
  const existing = readJsonFile<NewsArticle[]>(fileName, []);
  const filtered = existing.filter((a) => a.slug !== slug);
  writeJsonFile(fileName, filtered);
  addDeletedSlug(slug);
}

export function listLocalNewsImages(): string[] {
  try {
    const imgDir = path.join(process.cwd(), 'public', 'images', 'news');
    if (!fs.existsSync(imgDir)) return [];
    return fs
      .readdirSync(imgDir)
      .filter((f) => /\.(jpg|jpeg|png|webp)$/i.test(f))
      .sort()
      .map((f) => `/images/news/${f}`);
  } catch {
    return [];
  }
}
