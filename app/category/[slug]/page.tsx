import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CategoryArchiveView } from '@/components/CategoryArchiveView';
import { CATEGORIES, SITE_CONFIG } from '@/lib/site-config';
import { CategorySlug } from '@/lib/types';

export function generateStaticParams() {
  return CATEGORIES.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cat = CATEGORIES.find((c) => c.slug === slug);
  if (!cat) return {};

  return {
    title: `${cat.nameEn} News & Analysis`,
    description: cat.descriptionEn,
    alternates: {
      canonical: `${SITE_CONFIG.url}/category/${cat.slug}`,
      languages: {
        en: `${SITE_CONFIG.url}/category/${cat.slug}`,
        ta: `${SITE_CONFIG.url}/tamil/category/${cat.slug}`,
      },
    },
  };
}

export default async function EnglishCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cat = CATEGORIES.find((c) => c.slug === slug);
  if (!cat) notFound();

  return (
    <CategoryArchiveView
      lang="en"
      badge={`${cat.nameEn.toUpperCase()} DESK`}
      title={`${cat.nameEn} News & Coverage`}
      subtitle={cat.descriptionEn}
      fixedCategory={cat.slug as CategorySlug}
    />
  );
}
