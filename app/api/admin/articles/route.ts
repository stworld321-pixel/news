import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import {
  deleteArticleBySlug,
  listLocalNewsImages,
  upsertLiveArticle,
} from '@/lib/admin-store';
import { getServerArticlesByLang } from '@/lib/server-articles';
import { EditionLang, NewsArticle } from '@/lib/types';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const lang = searchParams.get('lang') || 'all';

  const en = lang === 'ta' ? [] : getServerArticlesByLang('en');
  const ta = lang === 'en' ? [] : getServerArticlesByLang('ta');
  const articles = [...en, ...ta].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  return NextResponse.json({
    articles,
    images: listLocalNewsImages(),
  });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = (await request.json()) as Partial<NewsArticle>;
    if (!body.title || !body.lang || !body.category) {
      return NextResponse.json(
        { error: 'Title, language edition, and category are required.' },
        { status: 400 }
      );
    }

    const lang: EditionLang = body.lang === 'ta' ? 'ta' : 'en';
    const now = new Date();
    const cleanSlug =
      body.slug?.trim() ||
      `${body.title
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .trim()
        .replace(/\s+/g, '-')
        .slice(0, 60) || `${lang}-${body.category}`}-${Math.random().toString(36).slice(2, 6)}`;

    const article: NewsArticle = {
      id: body.id || `${lang}-admin-${Date.now()}`,
      slug: cleanSlug,
      lang,
      title: body.title.trim(),
      excerpt: body.excerpt?.trim() || body.directAnswer?.trim().slice(0, 200) || body.title.trim(),
      category: body.category,
      categoryLabel: body.categoryLabel?.trim() || body.category,
      kind: body.kind === 'essay' ? 'essay' : 'news',
      isBreaking: Boolean(body.isBreaking),
      isLeadHero: Boolean(body.isLeadHero),
      isDeveloping: Boolean(body.isDeveloping),
      isTrending: Boolean(body.isTrending),
      publishedAt: body.publishedAt || now.toISOString(),
      updatedAt: now.toISOString(),
      displayDate:
        body.displayDate ||
        now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      displayTime:
        body.displayTime ||
        now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
      readTimeMinutes: Number(body.readTimeMinutes) || 5,
      coverImage: body.coverImage?.trim() || '/images/news/ai-datacenter-grid.jpg',
      coverAlt: body.coverAlt?.trim() || body.title.trim(),
      authorId: body.authorId || (lang === 'ta' ? 'karthik-sundaram' : 'arjun-menon'),
      tags: Array.isArray(body.tags) && body.tags.length > 0 ? body.tags : [body.category],
      directAnswer: body.directAnswer?.trim() || body.excerpt?.trim() || body.title.trim(),
      keyTakeaways: Array.isArray(body.keyTakeaways) ? body.keyTakeaways.filter(Boolean) : [],
      entities: Array.isArray(body.entities) ? body.entities.filter((e) => e.label && e.value) : [],
      sections:
        Array.isArray(body.sections) && body.sections.length > 0
          ? body.sections
          : [{ heading: lang === 'ta' ? 'முழுச் செய்தி' : 'Full Story', paragraphs: [body.excerpt || body.title] }],
      faqs: Array.isArray(body.faqs) ? body.faqs.filter((f) => f.question && f.answer) : [],
      views: body.views || '1.2K',
    };

    const saved = upsertLiveArticle(article);
    return NextResponse.json({ ok: true, article: saved });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to save article' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get('slug');
  const lang = (searchParams.get('lang') === 'ta' ? 'ta' : 'en') as EditionLang;

  if (!slug) {
    return NextResponse.json({ error: 'Missing slug parameter' }, { status: 400 });
  }

  deleteArticleBySlug(slug, lang);
  return NextResponse.json({ ok: true, deletedSlug: slug });
}
