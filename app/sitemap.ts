import type { MetadataRoute } from 'next';
import { getArticleUrl, isThinArticle } from '@/lib/articles';
import { getServerArticlesByLang, getServerCategories } from '@/lib/server-articles';
import { SITE_CONFIG } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const enArticles = getServerArticlesByLang('en');
  const taArticles = getServerArticlesByLang('ta');
  const categories = getServerCategories();

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: SITE_CONFIG.url,
      lastModified: now,
      changeFrequency: 'hourly',
      priority: 1.0,
      alternates: {
        languages: {
          en: SITE_CONFIG.url,
          ta: `${SITE_CONFIG.url}/tamil`,
        },
      },
    },
    {
      url: `${SITE_CONFIG.url}/tamil`,
      lastModified: now,
      changeFrequency: 'hourly',
      priority: 1.0,
      alternates: {
        languages: {
          ta: `${SITE_CONFIG.url}/tamil`,
          en: SITE_CONFIG.url,
        },
      },
    },
    { url: `${SITE_CONFIG.url}/news`, lastModified: now, changeFrequency: 'hourly', priority: 0.9 },
    { url: `${SITE_CONFIG.url}/blog`, lastModified: now, changeFrequency: 'daily', priority: 0.85 },
    { url: `${SITE_CONFIG.url}/trending`, lastModified: now, changeFrequency: 'hourly', priority: 0.9 },
    { url: `${SITE_CONFIG.url}/tamil/blog`, lastModified: now, changeFrequency: 'daily', priority: 0.85 },
    { url: `${SITE_CONFIG.url}/tamil/trending`, lastModified: now, changeFrequency: 'hourly', priority: 0.9 },
    { url: `${SITE_CONFIG.url}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_CONFIG.url}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE_CONFIG.url}/write-for-us`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE_CONFIG.url}/privacy`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_CONFIG.url}/terms`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
  ];

  const categoryPages: MetadataRoute.Sitemap = categories.flatMap((cat) => [
    {
      url: `${SITE_CONFIG.url}/category/${cat.slug}`,
      lastModified: now,
      changeFrequency: 'hourly' as const,
      priority: 0.85,
      alternates: {
        languages: {
          en: `${SITE_CONFIG.url}/category/${cat.slug}`,
          ta: `${SITE_CONFIG.url}/tamil/category/${cat.slug}`,
        },
      },
    },
    {
      url: `${SITE_CONFIG.url}/tamil/category/${cat.slug}`,
      lastModified: now,
      changeFrequency: 'hourly' as const,
      priority: 0.85,
      alternates: {
        languages: {
          ta: `${SITE_CONFIG.url}/tamil/category/${cat.slug}`,
          en: `${SITE_CONFIG.url}/category/${cat.slug}`,
        },
      },
    },
  ]);

  const articlePages: MetadataRoute.Sitemap = [...enArticles, ...taArticles].filter((a) => !isThinArticle(a)).map((article) => ({
    url: `${SITE_CONFIG.url}${getArticleUrl(article)}`,
    lastModified: new Date(article.updatedAt),
    changeFrequency: 'daily' as const,
    priority: 0.9,
  }));

  return [...staticPages, ...categoryPages, ...articlePages];
}
