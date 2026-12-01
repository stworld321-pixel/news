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
    title: `${cat.nameTa} | தமிழ் செய்திகள்`,
    description: cat.descriptionTa,
    alternates: {
      canonical: `${SITE_CONFIG.url}/tamil/category/${cat.slug}`,
      languages: {
        ta: `${SITE_CONFIG.url}/tamil/category/${cat.slug}`,
        en: `${SITE_CONFIG.url}/category/${cat.slug}`,
      },
    },
    openGraph: {
      locale: 'ta_IN',
    },
  };
}

export default async function TamilCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cat = CATEGORIES.find((c) => c.slug === slug);
  if (!cat) notFound();

  return (
    <CategoryArchiveView
      lang="ta"
      badge="தமிழ் செய்திப் பிரிவு"
      title={cat.nameTa}
      subtitle={cat.descriptionTa}
      fixedCategory={cat.slug as CategorySlug}
    />
  );
}
