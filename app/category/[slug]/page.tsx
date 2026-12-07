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
  const isEmpty = !getServerArticlesByLang('en').some((a) => a.category === cat.slug);

  return {
    ...(isEmpty ? { robots: { index: false, follow: true } } : {}),
    title: `${cat.nameEn} News & Analysis`,
    description: cat.descriptionEn,
    alternates: {
      canonical: `${SITE_CONFIG.url}/category/${cat.slug}`,
      languages: {
        en: `${SITE_CONFIG.url}/category/${cat.slug}`,
        ta: `${SITE_CONFIG.url}/tamil/category/${cat.slug}`,
        'x-default': `${SITE_CONFIG.url}/category/${cat.slug}`,
      },
    },
    openGraph: {
      type: 'website',
      url: `${SITE_CONFIG.url}/category/${cat.slug}`,
      title: `${cat.nameEn} | ${SITE_CONFIG.name}`,
      description: cat.descriptionEn,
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

  const collectionJsonLd = buildCollectionPageJsonLd({
    name: cat.nameEn,
    description: cat.descriptionEn,
    path: `/category/${cat.slug}`,
    lang: 'en',
    articles: getServerArticlesByLang('en').filter((a) => a.category === cat.slug),
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <CategoryArchiveView
      lang="en"
      badge={`${cat.nameEn.toUpperCase()} DESK`}
      title={`${cat.nameEn} News & Coverage`}
      subtitle={cat.descriptionEn}
      fixedCategory={cat.slug as CategorySlug}
      />
    </>
  );
}
