import { ImageResponse } from 'next/og';
import { getServerArticleBySlug } from '@/lib/server-articles';
import { SITE_CONFIG } from '@/lib/site-config';

// Our own cover art, so stories never need another publisher's photograph.
export async function GET(_request: Request, { params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  const article = getServerArticleBySlug(slug, lang === 'ta' ? 'ta' : 'en');
  if (!article) return new Response('Not found', { status: 404 });

  // The image renderer does not shape Tamil script correctly, so Tamil cards
  // carry the desk name in English instead of the headline.
  const headline = article.lang === 'en' ? article.title : `${article.category.toUpperCase()} NEWS`;
  const kicker = article.lang === 'en' ? article.category.toUpperCase() : 'TAMIL EDITION';

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: 'linear-gradient(135deg, #070A10 0%, #14202E 60%, #4A0E2E 100%)',
          color: '#FFFFFF',
        }}
      >
        <div style={{ display: 'flex' }}>
          <div style={{ display: 'flex', background: '#DB2777', borderRadius: 40, padding: '10px 28px', fontSize: 26 }}>
            {kicker}
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: headline.length > 90 ? 52 : 66, lineHeight: 1.2 }}>{headline}</div>
        <div style={{ display: 'flex', fontSize: 30, color: '#F472B6' }}>{SITE_CONFIG.name}</div>
      </div>
    ),
    { width: 1200, height: 675 }
  );
}
