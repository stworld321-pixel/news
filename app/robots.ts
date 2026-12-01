import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/api/'],
      },
      {
        userAgent: 'Googlebot-News',
        allow: ['/', '/news/', '/tamil/', '/category/', '/blog/'],
      },
      {
        userAgent: ['OAI-SearchBot', 'GPTBot', 'PerplexityBot', 'ClaudeBot'],
        allow: '/',
      },
    ],
    sitemap: [`${SITE_CONFIG.url}/sitemap.xml`, `${SITE_CONFIG.url}/news-sitemap.xml`],
  };
}
