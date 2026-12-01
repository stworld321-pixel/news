import { getArticleUrl } from '@/lib/articles';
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
  const articles = getServerArticlesByLang('ta');

  const items = articles
    .map((a) => {
      const link = `${SITE_CONFIG.url}${getArticleUrl(a)}`;
      return `    <item>
      <title>${escapeXml(a.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${new Date(a.publishedAt).toUTCString()}</pubDate>
      <category>${escapeXml(a.categoryLabel)}</category>
      <description>${escapeXml(a.directAnswer || a.excerpt)}</description>
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_CONFIG.name)} - தமிழ் பதிப்பு</title>
    <link>${SITE_CONFIG.url}/tamil</link>
    <description>${escapeXml(SITE_CONFIG.taglineTa)}</description>
    <language>ta-IN</language>
    <atom:link href="${SITE_CONFIG.url}/tamil/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  });
}
