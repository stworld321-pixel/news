import { getArticleUrl, isThinArticle } from '@/lib/articles';
import { getServerArticlesByLang } from '@/lib/server-articles';
import { SITE_CONFIG } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  // Google's news sitemap spec covers the last two days only; older entries are
  // ignored and were padding this file with stale URLs.
  const cutoff = Date.now() - 2 * 24 * 60 * 60 * 1000;
  const articles = [...getServerArticlesByLang('en'), ...getServerArticlesByLang('ta')]
    .filter((article) => new Date(article.publishedAt).getTime() >= cutoff && !isThinArticle(article))
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

  const itemsXml = articles
    .map((article) => {
      const url = `${SITE_CONFIG.url}${getArticleUrl(article)}`;
      return `  <url>
    <loc>${escapeXml(url)}</loc>
    <news:news>
      <news:publication>
        <news:name>${escapeXml(SITE_CONFIG.name)}</news:name>
        <news:language>${article.lang}</news:language>
      </news:publication>
      <news:publication_date>${article.publishedAt}</news:publication_date>
      <news:title>${escapeXml(article.title)}</news:title>
      <news:keywords>${escapeXml(article.tags.join(', '))}</news:keywords>
    </news:news>
  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${itemsXml}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=900, stale-while-revalidate=1800',
    },
  });
}
