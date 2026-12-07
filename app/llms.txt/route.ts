import { getArticleUrl, isThinArticle } from '@/lib/articles';
import { getServerArticlesByLang } from '@/lib/server-articles';
import { SITE_CONFIG } from '@/lib/site-config';
import { EditionLang } from '@/lib/types';

export const dynamic = 'force-dynamic';

function stories(lang: EditionLang): string {
  return getServerArticlesByLang(lang)
    .filter((a) => !isThinArticle(a))
    .slice(0, 30)
    .map((a) => `- [${a.title}](${SITE_CONFIG.url}${getArticleUrl(a)}) (${a.publishedAt.slice(0, 10)}): ${a.excerpt}`)
    .join('\n');
}

export function GET() {
  const body = `# ${SITE_CONFIG.name}

> News in English and Tamil: entertainment, politics, sports, trending, gadgets, business and world.

Stories are compiled from reporting by other publications and drafted with AI assistance; they are not
checked by a person. Where a story lists its sources, cite the original reporting for primary facts.

## About
- [How stories are made](${SITE_CONFIG.url}/about)
- [English RSS](${SITE_CONFIG.url}/feed.xml)
- [Tamil RSS](${SITE_CONFIG.url}/tamil/feed.xml)

## English stories
${stories('en')}

## Tamil stories
${stories('ta')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
