import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { getStoredCategories, saveStoredCategories } from '@/lib/admin-store';
import { CategoryMeta } from '@/lib/types';

export const dynamic = 'force-dynamic';

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  return NextResponse.json({ categories: getStoredCategories() });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = (await request.json()) as Partial<CategoryMeta>;
    if (!body.slug || !body.nameEn || !body.nameTa) {
      return NextResponse.json(
        { error: 'Slug, English name, and Tamil name are required.' },
        { status: 400 }
      );
    }

    const cleanSlug = body.slug
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '') as CategoryMeta['slug'];

    const current = getStoredCategories();
    const nextCat: CategoryMeta = {
      slug: cleanSlug,
      nameEn: body.nameEn.trim(),
      nameTa: body.nameTa.trim(),
      descriptionEn: body.descriptionEn?.trim() || `${body.nameEn.trim()} news and analysis.`,
      descriptionTa: body.descriptionTa?.trim() || `${body.nameTa.trim()} தொடர்பான சமீபத்திய செய்திகள்.`,
      colorClass: body.colorClass || 'bg-pink-600 text-white',
    };

    const idx = current.findIndex((c) => c.slug === cleanSlug);
    if (idx >= 0) {
      current[idx] = nextCat;
    } else {
      current.push(nextCat);
    }

    const saved = saveStoredCategories(current);
    return NextResponse.json({ ok: true, category: nextCat, categories: saved });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to save category' },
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
  if (!slug) {
    return NextResponse.json({ error: 'Missing slug parameter' }, { status: 400 });
  }

  const current = getStoredCategories();
  const next = current.filter((c) => c.slug !== slug);
  if (next.length === 0) {
    return NextResponse.json({ error: 'At least one category must remain.' }, { status: 400 });
  }
  saveStoredCategories(next);
  return NextResponse.json({ ok: true, categories: next });
}
