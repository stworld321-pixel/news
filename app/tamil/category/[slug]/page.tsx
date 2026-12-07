import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CategoryArchiveView } from '@/components/CategoryArchiveView';
import { buildCollectionPageJsonLd } from '@/lib/seo';
import { getServerArticlesByLang } from '@/lib/server-articles';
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
  const isEmpty = !getServerArticlesByLang('ta').some((a) => a.category === cat.slug);

  return {
    ...(isEmpty ? { robots: { index: false, follow: true } } : {}),
    title: `${cat.nameTa} | தமிழ் செய்திகள்`,
    description: cat.descriptionTa,
    alternates: {
      canonical: `${SITE_CONFIG.url}/tamil/category/${cat.slug}`,
      languages: {
        ta: `${SITE_CONFIG.url}/tamil/category/${cat.slug}`,
        en: `${SITE_CONFIG.url}/category/${cat.slug}`,
        'x-default': `${SITE_CONFIG.url}/category/${cat.slug}`,
      },
    },
    openGraph: {
      type: 'website',
      locale: 'ta_IN',
      url: `${SITE_CONFIG.url}/tamil/category/${cat.slug}`,
      title: `${cat.nameTa} | ${SITE_CONFIG.name}`,
      description: cat.descriptionTa,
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

  const collectionJsonLd = buildCollectionPageJsonLd({
    name: cat.nameTa,
    description: cat.descriptionTa,
    path: `/tamil/category/${cat.slug}`,
    lang: 'ta',
    articles: getServerArticlesByLang('ta').filter((a) => a.category === cat.slug),
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <CategoryArchiveView
      lang="ta"
      badge="தமிழ் செய்திப் பிரிவு"
      title={cat.nameTa}
      subtitle={cat.descriptionTa}
      fixedCategory={cat.slug as CategorySlug}
      />
    </>
  );
}
